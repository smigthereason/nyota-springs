#!/usr/bin/env python3
"""Recover the exact river/eagle photographs from the old Camp page before DNS cutover.
Run from project root; Python 3 standard library only. Explicit files/URLs override discovery.
Never selects an unrelated gallery image or changes the existing manifest on a failed import.
"""
import argparse
import html
import json
import os
from pathlib import Path
import re
import struct
import sys
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
PAGE = 'https://nyotasprings.com/the-camp/'
HOSTS = {'nyotasprings.com', 'www.nyotasprings.com', 'gallery.nyotasprings.com'}
MAX = 25 * 1024 * 1024
VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
TARGETS = {'river': 'you hear it before you see it', 'eagle': 'the martial eagle'}


def fetch(url):
    def allowed(value):
        p = urlsplit(value)
        return p.scheme == 'https' and p.hostname in HOSTS
    if not allowed(url):
        raise ValueError('Use an HTTPS Nyota Springs media URL or a local image file')
    with urlopen(Request(url, headers={'User-Agent': 'Mozilla/5.0 (Nyota Springs media migration)'}), timeout=30) as r:
        if not allowed(r.geturl()):
            raise ValueError('Unexpected redirect; save the image locally and import it instead')
        data = r.read(MAX + 1)
        if len(data) > MAX:
            raise ValueError('File exceeds 25 MB')
        return data


def norm(text):
    return ' '.join(re.sub(r'[^a-z0-9 ]', ' ', html.unescape(text).lower()).split())


class Node:
    def __init__(self, tag, attrs=(), parent=None):
        self.tag, self.attrs, self.parent = tag, dict(attrs), parent
        self.children, self.text = [], []

    def descendants(self):
        yield self
        for child in self.children:
            yield from child.descendants()

    def content(self):
        # Parts are recorded in document order, including inline spans/italics.
        return ' '.join(p.content() if isinstance(p, Node) else p for p in self.text)


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = self.current = Node('root')

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.current)
        self.current.children.append(node)
        self.current.text.append(node)
        if tag not in VOID:
            self.current = node

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        n = self.current
        while n.parent and n.tag != tag:
            n = n.parent
        if n.parent:
            self.current = n.parent

    def handle_data(self, data):
        self.current.text.append(data)


def img_url(node):
    a = node.attrs
    srcset = a.get('data-srcset') or a.get('data-lazy-srcset') or a.get('srcset') or ''
    candidates = re.findall(r'(\S+)\s+(\d+)w', srcset)
    src = max(candidates, key=lambda pair: int(pair[1]))[0] if candidates else (
        a.get('data-src') or a.get('data-lazy-src') or a.get('src') or '')
    url = urljoin(PAGE, src)
    if src and urlsplit(url).hostname in HOSTS and '/wp-content/uploads/' in urlsplit(url).path:
        return url
    return None


def find_originals(page):
    tree = Tree()
    tree.feed(page)
    headings = [n for n in tree.root.descendants() if n.tag in ('h1','h2','h3','h4','h5','h6')]
    result = {}
    for key, target in TARGETS.items():
        matches = [n for n in headings if target in norm(n.content())]
        if len(matches) != 1:
            continue  # ambiguity: ask for the exact asset, do not guess
        node = matches[0].parent
        while node and node.tag not in ('body','html','root','main'):
            descendants = list(node.descendants())
            other_targets = [t for k,t in TARGETS.items() if k != key]
            if any(any(t in norm(n.content()) for t in other_targets) for n in descendants if n.tag in ('h1','h2','h3','h4','h5','h6')):
                break
            urls = {url for n in descendants if n.tag == 'img' and (url := img_url(n))}
            if urls:
                if len(urls) == 1:
                    result[key] = urls.pop()
                break  # don't expand a row with multiple candidate photographs
            node = node.parent
    if result.get('river') == result.get('eagle'):
        return {}
    return result


def image_info(b):
    if b.startswith(b'\x89PNG\r\n\x1a\n') and len(b) >= 24:
        return 'png', *struct.unpack('>II', b[16:24])
    if b.startswith(b'\xff\xd8'):
        i = 2
        while i + 4 < len(b):
            if b[i] != 255:
                break
            while i < len(b) and b[i] == 255:
                i += 1
            if i >= len(b):
                break
            marker = b[i]; i += 1
            if marker in (0xd8, 0xd9) or 0xd0 <= marker <= 0xd7:
                continue
            length = int.from_bytes(b[i:i+2], 'big')
            if length < 2 or i + length > len(b):
                break
            if marker in (0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf) and length >= 7:
                h,w = struct.unpack('>HH', b[i+3:i+7])
                return 'jpg', w,h
            i += length
    if len(b) >= 30 and b[:4] == b'RIFF' and b[8:12] == b'WEBP':
        if b[12:16] == b'VP8X':
            return 'webp', 1+int.from_bytes(b[24:27],'little'), 1+int.from_bytes(b[27:30],'little')
        if b[12:16] == b'VP8 ' and b[23:26] == b'\x9d\x01\x2a':
            w,h = struct.unpack('<HH', b[26:30]); return 'webp',w & 0x3fff,h & 0x3fff
        if b[12:16] == b'VP8L' and b[20] == 0x2f:
            bits=int.from_bytes(b[21:25],'little'); return 'webp',(bits & 0x3fff)+1,((bits >> 14)&0x3fff)+1
    raise ValueError('Expected a JPEG, PNG or WebP photograph')


def import_photo(key, source):
    if source.startswith('https://'):
        # WordPress srcset can advertise resized variants; prefer the matching full-size URL.
        full = re.sub(r'-\d+x\d+(?=\.(?:jpe?g|png|webp)(?:\?|$))', '', source, flags=re.I)
        if full != source:
            try:
                data = fetch(full)
                image_info(data)
            except Exception:
                data = fetch(source)
        else:
            data = fetch(source)
    else:
        path = Path(source).expanduser()
        if path.stat().st_size > MAX:
            raise ValueError('File exceeds 25 MB')
        data = path.read_bytes()
    ext,w,h = image_info(data)
    if len(data) < 1000 or max(w,h) < 1000 or min(w,h) < 450:
        raise ValueError(f'Image is only {w}x{h}; use the original/full-size photograph')
    relative = f'/camp-original/{key}.{ext}'
    dest = ROOT/'public'/relative.lstrip('/')
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix('.tmp')
    tmp.write_bytes(data)
    os.replace(tmp,dest)
    print(f'IMPORTED {key}: {w}x{h} -> {relative} ({source})')
    return relative


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--river', help='Exact river image URL or local original photograph')
    parser.add_argument('--eagle', help='Exact eagle image URL or local original photograph')
    parser.add_argument('--page', help='Saved HTML source of original Camp page (optional)')
    args=parser.parse_args()
    path=ROOT/'src/data/camp-original-photos.json'
    manifest=json.loads(path.read_text())
    candidates={}
    if any(not getattr(args,k) and not (manifest.get(k) and (ROOT/'public'/manifest[k].lstrip('/')).is_file()) for k in TARGETS):
        try:
            page=Path(args.page).read_text(encoding='utf8') if args.page else fetch(PAGE).decode('utf8','replace')
            candidates=find_originals(page)
        except Exception as e:
            print('Could not discover original page images:',e,file=sys.stderr)
    for key in TARGETS:
        explicit=getattr(args,key)
        if not explicit and manifest.get(key) and (ROOT/'public'/manifest[key].lstrip('/')).is_file():
            print('RETAINED',key); continue
        source=explicit or candidates.get(key)
        if not source:
            print(f'UNRESOLVED {key}: supply --{key} with the exact image URL or downloaded file.',file=sys.stderr); continue
        try:
            manifest[key]=import_photo(key,source)
        except Exception as e:
            print(f'FAILED {key}: {e}',file=sys.stderr)
    tmp=path.with_suffix('.tmp'); tmp.write_text(json.dumps(manifest,indent=2)+'\n'); os.replace(tmp,path)
    count=sum(bool(manifest.get(k) and (ROOT/'public'/manifest[k].lstrip('/')).is_file()) for k in TARGETS)
    print(f'{count}/2 original Camp photographs available. Visually verify both against the old page before release.')
    return 0 if count == 2 else 1


if __name__ == '__main__':
    sys.exit(main())

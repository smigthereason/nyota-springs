#!/usr/bin/env python3
"""Recover original featured images and article text before the WordPress cutover.
Run from the website root: python3 scripts/import-nyota-journal.py
Uses public WordPress REST API first and the Elementor journal page as fallback.
No credentials are required; never writes a substitute image as an original.
"""
import html, json, re, sys, urllib.request, urllib.parse, pathlib, os
from html.parser import HTMLParser
ROOT=pathlib.Path(__file__).resolve().parents[1]
BASE='https://nyotasprings.com'
KEYS={'giraffes':'giraffes that walk through camp','river':'olmeirui river sounds like','honey':'honey from the paperbark trees','migration':'migration looks like from siana','eagle':'martial eagle','elephants':'elephant corridor after dark'}
MAX=25*1024*1024

def fetch(url):
    parsed=urllib.parse.urlsplit(url)
    if parsed.scheme!='https' or parsed.hostname not in ('nyotasprings.com','www.nyotasprings.com'):
        raise ValueError('Not an approved WordPress URL: '+url)
    req=urllib.request.Request(url,headers={'User-Agent':'NyotaSpringsMediaMigration/1.0','Accept':'*/*'})
    with urllib.request.urlopen(req,timeout=25) as r:
        final=urllib.parse.urlsplit(r.geturl())
        if final.scheme!='https' or final.hostname not in ('nyotasprings.com','www.nyotasprings.com'): raise ValueError('Unexpected redirect')
        b=r.read(MAX+1)
        if len(b)>MAX: raise ValueError('Response exceeds limit')
        return b,r.headers.get_content_type()

def plain(s): return ' '.join(html.unescape(re.sub(r'<[^>]+>',' ',s or '')).split())
def identify(title):
    text=plain(title).lower()
    return next((key for key,phrase in KEYS.items() if phrase in text),None)
def paras(content):
    return [p for p in (plain(s) for s in re.findall(r'<p\b[^>]*>(.*?)</p>',content or '',re.S|re.I)) if p]

class ArticleParser(HTMLParser):
    def __init__(self): super().__init__(convert_charrefs=True); self.articles=[]; self.current=None; self.depth=0; self.title_depth=0
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='article':
            if self.current is None: self.current={'title':'','images':[],'links':[]}; self.depth=1
            else: self.depth+=1
        if self.current is None:return
        if tag in ('h2','h3','h4'):self.title_depth+=1
        if tag=='a' and a.get('href'):self.current['links'].append(a['href'])
        if tag=='img':
            src=a.get('data-src') or a.get('data-lazy-src') or a.get('src')
            if src:
                srcset=a.get('data-srcset') or a.get('srcset') or ''
                candidates=[m for m in re.findall(r'(\S+)\s+(\d+)w',srcset)]
                if candidates:src=max(candidates,key=lambda m:int(m[1]))[0]
                self.current['images'].append((src,a.get('alt','')))
    def handle_data(self,data):
        if self.current is not None and self.title_depth:self.current['title']+=' '+data
    def handle_endtag(self,tag):
        if self.current is None:return
        if tag in ('h2','h3','h4'):self.title_depth=max(0,self.title_depth-1)
        if tag=='article':
            self.depth-=1
            if not self.depth:self.articles.append(self.current);self.current=None;self.title_depth=0

def recover_candidates():
    records={}
    try:
        posts=json.loads(fetch(BASE+'/wp-json/wp/v2/posts?per_page=100&_embed=1')[0])
        if not isinstance(posts,list):raise ValueError('REST did not return posts')
        for p in posts:
            key=identify(p.get('title',{}).get('rendered',''))
            if not key:continue
            featured=p.get('_embedded',{}).get('wp:featuredmedia',[])
            f=featured[0] if featured else {}
            if not f.get('source_url') and p.get('featured_media'):
                try:f=json.loads(fetch(BASE+'/wp-json/wp/v2/media/'+str(p['featured_media']))[0])
                except Exception:pass
            if f.get('source_url'): records[key]=(f['source_url'],f.get('alt_text',''),p.get('link',''),paras(p.get('content',{}).get('rendered','')))
    except Exception as e: print('REST API unavailable:',e,file=sys.stderr)
    if len(records)<len(KEYS):
        try:
            parser=ArticleParser();parser.feed(fetch(BASE+'/journal/')[0].decode('utf-8','replace'))
            for a in parser.articles:
                key=identify(a['title'])
                if not key or key in records or not a['images']:continue
                src,alt=a['images'][0]
                link=next((urllib.parse.urljoin(BASE,l) for l in a['links'] if '/2026/' in l),'')
                records[key]=(urllib.parse.urljoin(BASE,src),alt,link,[])
        except Exception as e: print('Journal HTML unavailable:',e,file=sys.stderr)
    return records

def main():
    manifest_path=ROOT/'src/data/journal-wordpress.json'; manifest=json.loads(manifest_path.read_text())
    directory=ROOT/'public/journal-original';directory.mkdir(parents=True,exist_ok=True)
    candidates=recover_candidates(); failed=[]
    for key in KEYS:
        if key not in candidates:
            existing=manifest.get(key,{}).get('image','')
            if existing.startswith('/journal-original/') and (ROOT/'public'/existing.lstrip('/')).is_file(): print('RETAINED',key);continue
            failed.append(key);continue
        src,alt,link,paragraphs=candidates[key]
        try:
            b,mime=fetch(src)
            ext='jpg' if b[:3]==b'\xff\xd8\xff' else 'png' if b[:8]==b'\x89PNG\r\n\x1a\n' else 'webp' if b[:4]==b'RIFF' and b[8:12]==b'WEBP' else None
            if not ext or len(b)<1000 or not mime.startswith('image/'):raise ValueError('Not a valid image response')
            name=f'{key}.{ext}'; path=directory/name; path.write_bytes(b)
            manifest[key]={'image':'/journal-original/'+name,'alt':plain(alt) or 'Original journal photograph: '+KEYS[key],'originalUrl':src,'paragraphs':paragraphs}
            print('IMPORTED',key,src)
        except Exception as e: failed.append(key);print('FAILED',key,e,file=sys.stderr)
    temp=manifest_path.with_suffix('.tmp');temp.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n');os.replace(temp,manifest_path)
    print(f'{len(KEYS)-len(failed)}/{len(KEYS)} original journal photographs available.')
    if failed: print('Unresolved (gallery illustrations remain): '+', '.join(failed),file=sys.stderr);return 1
    return 0
if __name__=='__main__':sys.exit(main())

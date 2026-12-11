"""Offline tests for the WordPress image resolver (standard library only)."""
import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('camp_import', ROOT/'scripts/import-nyota-camp-photos.py')
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
BASE = 'https://nyotasprings.com/wp-content/uploads/'
FIXTURE = f'''<main>
<div class="row"><img src="{BASE}river-300x200.jpg" srcset="{BASE}river-300x200.jpg 300w, {BASE}river.jpg 1600w"><div><h2>You hear it before <i>you see it.</i></h2></div></div>
<div class="row"><div><h2>The land is alive</h2><h3>The Martial Eagle</h3></div><img src="{BASE}eagle.jpg"></div></main>'''

class CampImportTests(unittest.TestCase):
    def test_matches_heading_row_and_largest_srcset(self):
        self.assertEqual(mod.find_originals(FIXTURE), {'river':BASE+'river.jpg', 'eagle':BASE+'eagle.jpg'})

    def test_ambiguous_row_does_not_guess(self):
        page=FIXTURE.replace('<div><h2>You hear', f'<img src="{BASE}other.jpg"><div><h2>You hear')
        self.assertNotIn('river',mod.find_originals(page))

    def test_exact_hd_image_dimensions(self):
        self.assertEqual(mod.image_info((ROOT/'public/camp-gallery/IMG_3144.jpg').read_bytes()), ('jpg',1920,1280))

    def test_poster_dimensions_and_invalid_payload(self):
        for f in ('bridge-poster.jpg','outside-tent-poster.jpg'):
            self.assertEqual(mod.image_info((ROOT/'public/camp-gallery'/f).read_bytes()), ('jpg',1280,720))
        with self.assertRaises(ValueError): mod.image_info(b'<html>not an image</html>')

if __name__ == '__main__': unittest.main()

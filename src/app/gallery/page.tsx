import PeekWindow from "@/components/home/PeekWindow";
import heroFilms from "@/data/hero-films.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/data/site-metadata";
import { EditorialHero, Section, Cta } from "@/components/editorial/Editorial";
import styles from "@/components/editorial/Editorial.module.css";
import { media } from "@/data/media";
import campIntroGallery from "@/data/camp-intro-gallery.json";
export const metadata: Metadata = pageMetadata(
  "/gallery",
  "Gallery | Nyota Springs Maasai Mara",
  "Explore genuine Nyota Springs photography and films of suites, the camp, dining and the Maasai Mara.",
);
export default function GalleryPage() { const photos = [
  [media.accommodation,"Accommodation"], [media.galleryInterior,"Suite interiors"], [media.family,"Family suite"], [media.galleryDining,"Dining"], [media.river,"River and grounds"], [media.wildlife,"Wildlife"], [media.camp,"The camp"], [campIntroGallery.landscape.path,"The landscape"], [media.people,"Life at Nyota Springs"],
]; return <>
  <EditorialHero eyebrow="The gallery · Siana" title="The Mara, in still frames." summary="Photographs and films of the spaces, landscapes and experiences that await at Nyota Springs." film={heroFilms.gallery}><a data-spring="" className={styles.button} href={media.gallery}>Explore the full gallery</a></EditorialHero>
  <Section eyebrow="A closer look" title="Moments at Nyota Springs."><div className={styles.galleryGrid}>{photos.map(([src,caption])=><figure key={caption}><a href={src} target="_blank" rel="noopener noreferrer"><PeekWindow className={styles.galleryPhoto} image={src} label={caption} /></a><figcaption>{caption}</figcaption></figure>)}</div><p className={styles.intro}>For the complete photographic collection and films, visit our dedicated gallery. Select a preview above to open its source image.</p><div className={styles.actions}><a data-spring="" className={styles.button} href={media.gallery}>View all photographs &amp; films</a></div></Section><Cta />
</>; }

import heroFilms from "@/data/hero-films.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/data/site-metadata";
import { EditorialHero, Section, Stories, Cta } from "@/components/editorial/Editorial";
import { media } from "@/data/media";
export const metadata: Metadata = pageMetadata(
  "/conservation",
  "Conservation | Nyota Springs Maasai Mara",
  "Discover Nyota Springs' relationship with the Siana Springs, Maasai community and wildlife corridor.",
);
export default function ConservationPage() { return <>
  <EditorialHero eyebrow="Conservation · Siana" title={"Rooted\nIn the Mara"} summary="A stay that respects the land, its wildlife and the communities who call it home." film={heroFilms.conservation} />
  <Section eyebrow="Land and people" title="A landscape worth protecting."><Stories items={[
    {title:"The natural springs",text:"The Siana Springs beside the property supply water to the camp and surrounding community. Nyota Springs was built near the springs rather than over them, to preserve the natural source.",image:media.river,alt:"River landscape at the camp"},
    {title:"Community at the centre",text:"Local Maasai guides and a team drawn from neighbouring communities share knowledge of the land. Nyota Springs states that part of each stay supports community initiatives in Siana.",image:media.people,alt:"Nyota Springs camp setting"},
    {title:"A living wildlife corridor",text:"Eland, giraffe, waterbuck and bushbuck visit the 100-acre property; elephants move along the adjacent corridor in the dry season. Martial eagles nest and hunt in the area, and the river sustains a rich variety of birdlife.",film:heroFilms.camp,alt:"Elephant walking in open savannah"},
    {title:"From the land to the kitchen",text:"Bees in the acacia and paperbark woodland produce honey used in the camp kitchen. The Olmeirui River and native vegetation shape the character of the property.",image:"/conservation-gallery/IMG_4431.jpg",alt:"A prepared dining table in the Nyota Springs restaurant"},
  ]} /></Section><Cta />
</>; }

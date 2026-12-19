import wildlifeStills from "@/data/wildlife-stills-v14-2.json";
import Link from "next/link";
import { Section, Stories, Cta } from "@/components/editorial/Editorial";
import styles from "@/components/editorial/Editorial.module.css";
import homeGallery from "@/data/home-gallery.json";
export default function DiscoverSections() { return <>
  <Section eyebrow="Life in the Mara" title="From first light to the stars."><Stories items={[
    { title:"Days out in the wild",text:"Follow the rhythms of the Mara on guided game drives and walks, then take breakfast out in the open or watch the evening light along the river.",image:homeGallery.guidedWalk.path,alt:"Maasai guides walking through the Siana landscape" },
    { title:"Nyota Nights",text:"A private dinner beneath the stars, the warmth of a Maasai bonfire and the quiet of the open landscape. Available by arrangement.",image:"/experience-gallery/nyota-nights-v1.jpg",alt:"Outdoor evening dining setup in the Maasai Mara",night:true },
  ]}/><div className={styles.actions}><Link data-spring="" className={styles.button} href="/experiences">Explore experiences</Link></div></Section>
  <Section eyebrow="Rooted in Siana" title="A camp with a connection to its land."><Stories items={[{title:"People, wildlife and the river",text:"Part of each stay supports community initiatives in the Siana area. Discover the springs, the surrounding wildlife and the people who share this landscape with our guests.",image:wildlifeStills.homeConservation.path,fullFrame:true,alt:"Elephant walking through the Mara grassland"}]}/><div className={styles.actions}><Link data-spring="" className={styles.button} href="/conservation">Our conservation story</Link><Link data-spring="" className={styles.outline} href="/gallery">Explore the gallery</Link><Link data-spring="" className={styles.outline} href="/journal">Read the journal</Link></div></Section>
  <Cta title="Your stay, your pace." text="Find out about rates, availability, transfers and private experiences. Our reservations team can help shape your visit." />
</>; }

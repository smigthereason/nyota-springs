import PeekWindow from "@/components/home/PeekWindow";
import heroFilms from "@/data/hero-films.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/data/site-metadata";
import { EditorialHero, Section, Cta } from "@/components/editorial/Editorial";
import { journal } from "@/data/journal";
import travel from "@/components/editorial/TravelEditorial.module.css";
export const metadata: Metadata = pageMetadata(
  "/journal",
  "Journal | Nyota Springs Maasai Mara",
  "Notes on wildlife, the Olmeirui River, camp honey, migration and the Siana landscape.",
);
function StoryCopy({story}:{story:typeof journal[number]}) { return <div className={travel.journalCopy}><p className={travel.eyebrow}>{story.category}</p><h3>{story.title}</h3><p>{story.text}</p>{!story.original&&<p className={travel.photoNote}>Photograph from the Nyota Springs gallery · {story.alt}</p>}{story.paragraphs.length>0&&<details><summary>Read the story <span aria-hidden="true">↓</span></summary>{story.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</details>}</div>; }
export default function JournalPage() { const [lead,...rest]=journal;return <>
  <EditorialHero eyebrow="The journal" title={"Notes\nFrom the Mara"} summary="Discover the wildlife, seasons and small details that make this landscape remarkable." film={heroFilms.journal} />
  <Section eyebrow="Field notes" title="Stories from Siana."><div className={travel.journal}><article className={`${travel.feature} ${travel.portraitFeature}`} id={lead.id}><PeekWindow className={travel.featurePhoto} image={lead.image} label={lead.alt} /><StoryCopy story={lead}/></article><div className={travel.journalGrid}>{rest.map(story=><article key={story.id} id={story.id} className={travel.journalStory}><PeekWindow className={travel.journalPhoto} image={story.image} label={story.alt} /><StoryCopy story={story}/></article>)}</div></div></Section>
  <Section eyebrow="From the field" title="Written by the people who know this land."><p style={{maxWidth:"44rem",margin:"auto",textAlign:"center"}}>The journal follows the changing seasons, wildlife and daily life around Nyota Springs. Return as new observations from the camp are added.</p></Section><Cta title="Discover the landscape for yourself." />
</>; }

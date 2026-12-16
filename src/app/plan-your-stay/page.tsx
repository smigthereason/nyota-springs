import heroFilms from "@/data/hero-films.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/data/site-metadata";
import { EditorialHero, Section, Cards } from "@/components/editorial/Editorial";
import styles from "@/components/editorial/Editorial.module.css";
import { contact, gettingHere, faqs } from "@/data/visitor";
import FaqAccordion from "@/components/editorial/FaqAccordion";
import EnquiryForm from "@/components/editorial/EnquiryForm";
export const metadata: Metadata = pageMetadata(
  "/plan-your-stay",
  "Plan Your Stay | Nyota Springs Maasai Mara",
  "Request availability, arrange transfers and plan a safari stay in Siana with the Nyota Springs reservations team.",
);
export default async function PlanPage({searchParams}: {searchParams: Promise<Record<string,string|string[]|undefined>>}) { const query=await searchParams; const first=(key:string)=>typeof query[key]==="string" ? query[key] as string : ""; return <>
  <EditorialHero eyebrow="Reservations · Maasai Mara" title={"Begin\nYour Journey"} summary="Tell us about your dates, guests and the experiences you have in mind. The reservations team will help arrange your stay." film={heroFilms.plan}><a data-spring="" className={styles.button} href="#enquiry">Make an enquiry</a></EditorialHero>
  <Section eyebrow="Make an enquiry" title="Tell us about your visit." id="enquiry"><p className={styles.intro}>Request availability and a quotation directly from the camp. An enquiry is not a confirmed booking. You can also call <a href={contact.tel}>{contact.phone}</a> or email <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p><EnquiryForm initial={{checkIn:first("checkIn"),checkOut:first("checkOut"),adults:first("adults"),children:first("children"),suite:first("suite"),mode:first("mode"),season:first("season"),residency:first("residency"),occupancy:first("occupancy"),activity:first("activity")}} /></Section>
  <Section eyebrow="Travel to Siana" title="Getting here." id="getting-here"><Cards items={gettingHere}/></Section>
  <Section eyebrow="Frequently asked" title="Before you arrive." id="faqs"><FaqAccordion items={faqs}/></Section>
  <Section eyebrow="Trade & press" title="Working with us."><p className={styles.intro}>For tour operator partnerships, travel trade, photography and press enquiries, contact the Nyota Springs team directly. We welcome thoughtful collaborations that respect the Mara and its communities.</p><div className={styles.actions}><a data-spring="" className={styles.button} href={`mailto:${contact.email}?subject=Trade%20and%20press%20enquiry`}>Contact the team</a><a data-spring="" className={styles.outline} href={contact.tel}>Call reservations</a></div></Section>
</>; }

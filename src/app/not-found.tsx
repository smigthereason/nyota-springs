import Link from "next/link";
import { EditorialHero } from "@/components/editorial/Editorial";
import styles from "@/components/editorial/Editorial.module.css";
import heroFilms from "@/data/hero-films.json";
export default function NotFound() { return <EditorialHero eyebrow="Page not found" title="A different path." summary="This page could not be found. Return to Nyota Springs or explore your stay." film={heroFilms.camp}><div className={styles.actions}><Link data-spring="" className={styles.button} href="/">Return home</Link><Link data-spring="" className={styles.outline} href="/plan-your-stay">Plan your stay</Link></div></EditorialHero>; }

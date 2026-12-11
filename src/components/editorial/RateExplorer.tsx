"use client";
import PeekWindow from "@/components/home/PeekWindow";
import { useState } from "react";
import Link from "next/link";
import { seasons, seasonDates, residencyOptions, suiteRates, rateEnquiry } from "@/data/rates";
import curated from "@/data/gallery-curated.json";
import styles from "./TravelEditorial.module.css";
import base from "./Editorial.module.css";

export default function RateExplorer() {
  const [resident,setResident]=useState(0);
  const [season,setSeason]=useState(0);
  const currency=resident===0?"KES":"USD";
  return <div className={styles.rateExplorer}>
    <div className={styles.filters}>
      <label>Guest residency<select value={resident} onChange={e=>setResident(Number(e.target.value))}>{residencyOptions.map((v,i)=><option key={v} value={i}>{v}</option>)}</select></label>
      <label>Travel season<select value={season} onChange={e=>setSeason(Number(e.target.value))}>{seasons.map((v,i)=><option key={v} value={i}>{v}</option>)}</select></label>
      <div className={styles.seasonNote}><strong>{seasons[season]} season</strong><span>{seasonDates[season]}</span></div>
    </div>
    <p className={styles.reference} role="status">Showing {currency} · {seasons[season]} season · per person, per night · full board. Published STO reference rates; request a confirmed guest quotation.</p>
    <div className={styles.rateGrid}>{suiteRates.map(rate=><article className={styles.rateCard} key={`${rate.suite}-${rate.occupancy}`}>
      <PeekWindow className={styles.ratePhoto} image={curated[rate.imageKey].path} label={`${rate.suite} at Nyota Springs`} speed={0.24} overscan={1.18} />
      <div className={styles.rateCopy}><p className={styles.eyebrow}>{rate.occupancy}</p><h3>{rate.suite}</h3><p>{rate.features}</p>
      <p className={styles.price}>{currency} {(resident===0?rate.kes[season]:rate.usd[season]).toLocaleString("en-US")}</p><p className={styles.priceUnit}>Per person / night · full board</p>
      <Link className={base.button} href={rateEnquiry(rate.suite,rate.occupancy,seasons[season],residencyOptions[resident])}>Request a quote <span aria-hidden="true">→</span></Link></div>
    </article>)}</div>
    <details className={styles.rateDetails}><summary>Compare all published seasonal rates</summary>
      <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Seasonal rates comparison"><table><caption>Full board · per person per night · {currency}</caption><thead><tr><th scope="col">Suite / occupancy</th>{seasons.map(s=><th key={s} scope="col">{s}</th>)}</tr></thead><tbody>{suiteRates.map(r=><tr key={r.suite+r.occupancy}><th scope="row">{r.suite}<small>{r.occupancy}</small></th>{(resident===0?r.kes:r.usd).map((p,i)=><td key={i}>{currency} {p.toLocaleString("en-US")}</td>)}</tr>)}</tbody></table></div>
    </details>
    <div className={styles.seasons}>{seasons.map((s,i)=><div key={s}><strong>{s}</strong><p>{seasonDates[i]}</p></div>)}</div>
    <p className={styles.reference}>The rate sheet lists 20 January in both peak and shoulder seasons. Confirm the applicable rate for that date or any stay spanning seasons. Rates include local taxes; park fees, game drives and other extras are separate.</p>
  </div>;
}

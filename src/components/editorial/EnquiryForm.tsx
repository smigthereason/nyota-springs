"use client";
import { useState, type FormEvent } from "react";
import { contact, suiteOptions } from "@/data/visitor";
import { kenyaToday, validDate, validStay, nextDay, guestCount } from "@/data/enquiry";
import { allowedChoice, seasons, residencyOptions, suiteRates, stayOptions, activities } from "@/data/rates";
import styles from "./Editorial.module.css";
type Initial = { checkIn:string; checkOut:string; adults:string; children:string; suite:string; mode:string; season:string; residency:string; occupancy:string; activity:string };
export default function EnquiryForm({initial}:{initial:Initial}) {
  const today=kenyaToday();
  const [checkIn,setCheckIn]=useState(validDate(initial.checkIn)&&initial.checkIn>=today?initial.checkIn:"");
  const [checkOut,setCheckOut]=useState(validStay(initial.checkIn,initial.checkOut,today)?initial.checkOut:"");
  const [status,setStatus]=useState("");
  const [draft,setDraft]=useState("");
  const [emailLink,setEmailLink]=useState("");
  const [suite,setSuite]=useState<string>(suiteOptions.find(s=>s===initial.suite)||"Any available suite");
  const [occupancy,setOccupancy]=useState(allowedChoice(initial.occupancy,suiteRates.filter(r=>r.suite===suite).map(r=>r.occupancy)));
  const requestedActivity=allowedChoice(initial.activity,activities.map(a=>a.name));
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validStay(checkIn,checkOut,today)) {setStatus("Choose a check-in date from today onward and a later check-out date.");return;}
    const data=new FormData(event.currentTarget);
    const value=(key:string)=>String(data.get(key)||"").trim();
    if (!value("name")||!value("email")) {setStatus("Enter your name and email address.");return;}
    const body=["Hello Nyota Springs reservations,","I would like to request availability and a quotation.","",`Name: ${value("name")}`,`Email: ${value("email")}`,`Phone: ${value("phone")||"Not provided"}`,`Check-in: ${checkIn}`,`Check-out: ${checkOut}`,`Adults: ${value("adults")}`,`Children: ${value("children")}`,`Suites: ${value("suites")}`,`Preferred suite: ${value("suite")}`,`Stay option: ${value("mode")}`,`Package basis: ${value("mode")===stayOptions[0] ? "Full board (confirm inclusions)" : "Tailored quotation"}`,`Rate basis: ${value("residency")||"Please advise"}`,`Season: ${value("season")||"Please advise"}`,`Occupancy: ${value("occupancy")||"Please advise"}`,`Activity enquiry: ${value("activity")||"None"}`,`Message: ${value("message")||"None"}`].join("\n");
    setDraft(body); setEmailLink(`mailto:${contact.email}?subject=${encodeURIComponent("Nyota Springs quotation request")}&body=${encodeURIComponent(body)}`);
    setStatus("Your enquiry draft is ready. Open your email app and send it to reservations, or copy the text into your webmail. Nothing has been sent yet.");
  }
  return <form className={styles.form} onSubmit={submit} onChange={()=>{if(draft){setDraft("");setEmailLink("");setStatus("");}}}>
    <div className={styles.formGrid}>
      <label>Full name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={150} required /></label>
      <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
      <label>Number of suites<input name="suites" type="number" min={1} max={100} defaultValue={1} required /></label>
      <label>Check-in<input name="checkIn" type="date" min={today} required value={checkIn} onChange={e=>{setCheckIn(e.target.value);if(checkOut<=e.target.value)setCheckOut("");}} /></label>
      <label>Check-out<input name="checkOut" type="date" min={nextDay(checkIn)||nextDay(today)} required value={checkOut} onChange={e=>setCheckOut(e.target.value)} /></label>
      <label>Adults<input name="adults" type="number" min={1} max={100} defaultValue={guestCount(initial.adults,occupancy==="Single"?1:2,1)} required /></label>
      <label>Children<input name="children" type="number" min={0} max={100} defaultValue={guestCount(initial.children,0,0)} required /></label>
      <label>Preferred suite<select name="suite" value={suite} onChange={e=>{setSuite(e.target.value);setOccupancy("");}}><option>Any available suite</option>{suiteOptions.map(s=><option key={s}>{s}</option>)}</select></label>
      <label>Stay option<select name="mode" defaultValue={allowedChoice(initial.mode,stayOptions)||"Please advise"}><option>Please advise</option>{stayOptions.map(mode=><option key={mode}>{mode}</option>)}</select></label>
      <label>Guest residency<select name="residency" defaultValue={allowedChoice(initial.residency,residencyOptions)}><option value="">Please advise</option>{residencyOptions.map(v=><option key={v}>{v}</option>)}</select></label>
      <label>Travel season<select name="season" defaultValue={allowedChoice(initial.season,seasons)}><option value="">Based on my travel dates</option>{seasons.map(v=><option key={v}>{v}</option>)}</select></label>
      <label>Occupancy preference<select name="occupancy" value={occupancy} onChange={e=>setOccupancy(e.target.value)}><option value="">Please advise</option>{suiteRates.filter(r=>r.suite===suite).map(r=><option key={r.occupancy}>{r.occupancy}</option>)}</select></label>
      <label>Activity of interest<select name="activity" defaultValue={requestedActivity}><option value="">None / please advise</option>{activities.map(a=><option key={a.name}>{a.name}</option>)}</select></label>
    </div>
    <label>Special requests or children's ages (optional)<textarea name="message" maxLength={1200} placeholder="Activities, transfers, dietary or accessibility requirements..." /></label>
    <p>We use these details only to prepare your enquiry in your browser. Sending it via your email app shares them with the reservations team.</p>
    <button className={styles.button} type="submit">Prepare email enquiry</button>
    <p role="status" className={styles.formStatus}>{status}</p>
    {draft&&<><label>Enquiry draft<textarea readOnly value={draft} rows={12}/></label><div className={styles.actions}><a data-spring="" className={styles.button} href={emailLink}>Open email app</a><button className={styles.outline} type="button" onClick={async()=>{try{await navigator.clipboard.writeText(draft);setStatus("Draft copied. Paste into your email and send to reservations.");}catch{setStatus("Copy the draft manually from the text box.");}}}>Copy draft</button></div></>}
  </form>;
}

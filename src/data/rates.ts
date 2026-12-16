// Source: Nyota Springs STO Rates 2026/2027, supplied PDF, pages 1–2.
// Game-drive rates and minimum guests reflect the client revision of 16 December 2026.
// Values are reference rates only; never auto-confirm retail rates or calculate a booking total.
export const seasons = ["Peak", "Shoulder", "Low"] as const;
export const residencyOptions = ["Resident (KES)", "Non-resident (USD)"] as const;
export const seasonDates = ["1 Jul–30 Sep; 21 Dec–20 Jan", "20 Jan–31 Mar; 1 Oct–14 Nov", "1 Apr–30 Jun; 15 Nov–20 Dec"] as const;
export const suiteRates = [
  { suite:"Standard Safari Suite", occupancy:"Single", kes:[35000,30000,24000], usd:[480,390,300], features:"One super king bed · private deck", imageKey:"standard" },
  { suite:"Standard Safari Suite", occupancy:"Double (per person sharing)", kes:[30000,27000,20000], usd:[450,350,270], features:"One super king bed · private deck", imageKey:"standard" },
  { suite:"Superior Suite", occupancy:"Up to 3 guests", kes:[40000,35000,28000], usd:[500,425,350], features:"Super king + single bed · ensuite", imageKey:"superior" },
  { suite:"Executive Suite", occupancy:"Up to 3 guests", kes:[42000,35000,30000], usd:[520,435,370], features:"Private lounge · indoor & outdoor showers", imageKey:"executive" },
  { suite:"Superior Family Suite", occupancy:"Up to 4 guests", kes:[35000,28000,20000], usd:[400,365,300], features:"Two bedrooms · living room · private deck", imageKey:"family" },
] as const;
export const activities = [
  {name:"Full-day game drive",usd:80,min:"3 guests"}, {name:"Half-day game drive",usd:60,min:"3 guests"},
  {name:"Bush breakfast",usd:40,min:"2 guests"}, {name:"Bush dinner",usd:25,min:"2 guests"},
  {name:"Nature walk",usd:25,min:"Not stated"}, {name:"Sundowner setup",usd:20,min:"2 guests"},
] as const;
export const stayOptions = ["The Full Experience", "The Private Retreat"] as const;
export function allowedChoice(value:string, choices:readonly string[]) { return choices.includes(value) ? value : ""; }
export function rateEnquiry(suite:string, occupancy:string, season:string, residency:string) {
  return `/plan-your-stay?${new URLSearchParams({suite,occupancy,season,residency,mode:stayOptions[0],package:"Full board"})}#enquiry`;
}

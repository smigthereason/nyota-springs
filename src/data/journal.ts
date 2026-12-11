import curated from "./gallery-curated.json" with { type: "json" };
import imported from "./journal-wordpress.json" with { type: "json" };

// The original journal supplies the story subjects; these are editorial summaries,
// not invented guide quotations. Imported featured images take priority.
const entries = [
  {id:"giraffes",title:"The giraffes that walk through camp",category:"Wildlife · Field notes",text:"Giraffes, elands, waterbucks and bushbucks visit the property. Their movement among the tents is a reminder that the camp is part of the wider ecosystem.",fallback:curated.journalWildlife.path,fallbackAlt:"Zebras on the lawns beside the camp"},
  {id:"river",title:"What the Olmeirui River sounds like at different hours",category:"Landscape · The river",text:"The river that winds around the property changes with the hours, from first light to midday and the stillness of night. Explore the landscape at an unhurried pace.",fallback:curated.journalLandscape.path,fallbackAlt:"Guided walk in the Nyota Springs landscape"},
  {id:"honey",title:"The honey from the paperbark trees",category:"Camp life · From the kitchen",text:"The woodland’s acacia and paperbark trees support bees whose honey is used in the camp kitchen. The connection between the land and the table is part of life here.",fallback:curated.journalBreakfast.path,fallbackAlt:"Outdoor breakfast table at Nyota Springs"},
  {id:"migration",title:"What the migration looks like from Siana",category:"Seasons · The wider Mara",text:"The great migration travels through the wider Mara ecosystem. Siana offers its own perspective on seasonal wildlife movement, away from the busiest crossing sites. Sightings vary with conditions.",fallback:curated.journalWalk.path,fallbackAlt:"Maasai guides walking through the Siana landscape"},
  {id:"eagle",title:"The Martial Eagle — what we know about the nest",category:"Wildlife · Birdlife",text:"A martial eagle has nested within the property, according to the camp’s journal. The woodland is part of the territory of this remarkable bird of prey.",fallback:curated.journalWoodland.path,fallbackAlt:"Woodland on the Nyota Springs property"},
  {id:"elephants",title:"The elephant corridor after dark",category:"Wildlife · After sunset",text:"During the dry months, elephants use the corridor alongside the property after sunset. The guides observe the changing rhythms of the land as the camp grows quiet.",fallback:curated.journalCamp.path,fallbackAlt:"The camp surrounded by trees"},
] as const;
type ImportedStory = { image:string; alt:string; originalUrl:string; paragraphs:string[] };
const recovered: Record<string,ImportedStory> = imported;
export const journal = entries.map(entry=>({ ...entry, image:recovered[entry.id]?.image || entry.fallback, alt:recovered[entry.id]?.alt || entry.fallbackAlt, original:!!recovered[entry.id]?.image, paragraphs:recovered[entry.id]?.paragraphs || [] }));

import wildlifeStills from "@/data/wildlife-stills-v14-2.json";
import heroFilms from "@/data/hero-films.json";
import type { Metadata } from "next";
import { pageMetadata } from "@/data/site-metadata";
import { EditorialHero, Section, Stories, Cards, Cta } from "@/components/editorial/Editorial";
import { media } from "@/data/media";
export const metadata: Metadata = pageMetadata(
  "/experiences",
  "Experiences | Nyota Springs Maasai Mara",
  "Explore game drives, bush breakfasts, guided walks, Maasai culture, sundowners and Nyota Nights in Siana.",
);
export default function ExperiencesPage() { return <>
  <EditorialHero eyebrow="Experiences · Maasai Mara" title="The Mara, at its own pace." summary="From the first light over the plains to evenings beside the river, discover the landscape with the people who know it best." film={heroFilms.experiences} />
  <Section eyebrow="Beyond the camp" title="Days shaped by discovery."><Stories items={[
    { title:"Game drives", text:"Set out in an open 4×4 with a guide to discover the Mara National Reserve. Early departures offer a chance to observe animals before the heat of the day; half-day and full-day drives are available.", image:wildlifeStills.experiencesGameDrives.path, alt:"Lion pride in the Mara grassland", note:"Game drives and park entry charged separately." },
    { title:"Bush breakfast", text:"After the morning drive, enjoy breakfast outdoors, surrounded by the savannah. Arrange a meal in the bush with the camp team.", image:media.dining, alt:"Dining at Nyota Springs", note:"On request; confirm charges." },
    { title:"Guided walks", text:"Explore the 100-acre property on foot with a Maasai guide. Look for wildlife tracks, birds and the woodland's smaller details.", image:"/experience-gallery/guided-walks-v1.jpg", alt:"Guests and Maasai guides walking through the conservancy", note:"On the property · Guide accompanied" },
    { title:"Maasai village visits", text:"Meet members of the surrounding community through introductions arranged by local guides, with respect for daily life, craft and tradition.", image:media.people, alt:"Nyota Springs community and camp", note:"Advance arrangement; entry fees may apply." },
    { title:"Hot-air balloon safari", text:"See the wider Mara from above at dawn with a partner operator. The team can coordinate the arrangements.", note:"Separate charge · Weather and availability dependent" },
    { title:"Conservation visits", text:"Meet the community members, monitors and rangers involved in protecting the Siana ecosystem on a working visit, rather than a staged performance.", note:"Prior arrangement required" },
  ]} /></Section>
  <Section eyebrow="On the property" title="Afternoons without a timetable."><Cards items={[
    {title:"River sandbanks",text:"Explore the changing river landscape with advice from the camp team."},
    {title:"Archery",text:"Learn the basics and cultural context from a Maasai guide."},
    {title:"Nature trail",text:"Discover the woodland and open grounds on the camp's 100 acres."},
    {title:"River lounge",text:"Take a book or a cold drink to the shaded riverside clearing with hammocks."},
    {title:"Lawn games",text:"Spend time outdoors on the camp grounds."},
    {title:"Sundowners",text:"Enjoy drinks beside the Olmeirui as the evening light fades; arrange the setup with the team."},
  ]} /></Section>
  <Section eyebrow="Signature experience" title="Nyota Nights"><Stories items={[{title:"Dinner beneath the stars",text:"An open-air meal and Maasai bonfire bring the day to a close. Private riverfront dinners and celebrations can also be arranged in advance.",image:"/experience-gallery/nyota-nights-v1.jpg",alt:"Outdoor evening dining setup in the Maasai Mara"}]} /></Section>
  <Cta />
</>; }

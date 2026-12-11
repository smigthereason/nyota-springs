import type { Metadata } from "next";
import AccommodationHero from "@/components/accommodation/AccommodationHero";
import AccommodationStory from "@/components/accommodation/AccommodationStory";

export const metadata: Metadata = {
  title: "Accommodation | Nyota Springs Maasai Mara",
  description:
    "Explore Nyota Springs accommodation in Siana, Maasai Mara: Standard Safari, Superior, Executive and Superior Family suites set across 100 private acres.",
};

export default function AccommodationPage() {
  return (
    <>
      <AccommodationHero />
      <AccommodationStory />
    </>
  );
}

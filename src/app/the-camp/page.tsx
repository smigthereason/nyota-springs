import type { Metadata } from "next";
import CampHero from "@/components/camp/CampHero";
import CampStory from "@/components/camp/CampStory";

export const metadata: Metadata = {
  title: "The Camp | Nyota Springs Maasai Mara",
  description:
    "Discover Nyota Springs in Siana, Maasai Mara — 100 private acres shaped by the Olmeirui River, open savannah, wildlife and quiet immersion.",
};

export default function TheCampPage() {
  return (
    <>
      <CampHero />
      <CampStory />
    </>
  );
}

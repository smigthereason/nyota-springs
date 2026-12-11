import curated from "./gallery-curated.json" with { type: "json" };
import mediaRepairs from "./media-repairs.json" with { type: "json" };

const repairedUrls: Record<string, string> = mediaRepairs;
function repairMedia(url: string): string { return Object.hasOwn(repairedUrls, url) ? repairedUrls[url] : url; }

// Public, client-approved media. Curated suites and dining use the reviewed gallery assets; other environment values take precedence.
// Keep /wp-content/uploads available after the domain cutover, or replace URLs
// with a permanent media hostname. Do not replace originals with thumbnails.
const wp = "https://nyotasprings.com/wp-content/uploads/";
export const media = {
  hero: process.env.NEXT_PUBLIC_NYOTA_HERO_IMAGE || wp + "2026/09/IMG_4470.jpg",
  about: repairMedia(process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE || wp + "nyota-gallery/set-7/IMG_3200-scaled.jpg"),
  aboutSoft: process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_SOFT || wp + "2026/09/camp-zebra.jpeg",
  aboutArch: process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_ARCH || wp + "2026/03/WhatsApp-Image-2026-03-17-at-17.49.24.jpeg",
  privateCamp: repairMedia(process.env.NEXT_PUBLIC_NYOTA_PRIVATE_CAMP_IMAGE || wp + "nyota-gallery/set-6/IMG_4485-scaled.jpg"),
  immersiveVideo: process.env.NEXT_PUBLIC_NYOTA_CAMP_IMMERSIVE_VIDEO || wp + "2026/09/Main_Area_1.mp4",
  journeyVideo: process.env.NEXT_PUBLIC_NYOTA_CAMP_JOURNEY_VIDEO || wp + "2026/09/Bridge.mp4",
  wildlife: process.env.NEXT_PUBLIC_NYOTA_CAMP_WILDLIFE_IMAGE || process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_SOFT || wp + "2026/09/camp-zebra.jpeg",
  land: process.env.NEXT_PUBLIC_NYOTA_CAMP_LAND_IMAGE || wp + "2026/03/2046681-scaled.jpg",
  river: repairMedia(process.env.NEXT_PUBLIC_NYOTA_CAMP_RIVER_IMAGE || wp + "nyota-gallery/set-10/IMG_3940-scaled.jpg"),
  dining: repairMedia(process.env.NEXT_PUBLIC_NYOTA_CAMP_DINING_IMAGE || wp + "nyota-gallery/set-1/IMG_2587-scaled.jpg"),
  people: repairMedia(process.env.NEXT_PUBLIC_NYOTA_CAMP_PEOPLE_IMAGE || wp + "nyota-gallery/set-10/IMG_3899-scaled.jpg"),
  camp: process.env.NEXT_PUBLIC_NYOTA_CAMP_HERO_IMAGE || wp + "2026/03/2-Copy-of-DSC07946-Enhanced-NR-scaled.jpg",
  ambience: repairMedia(process.env.NEXT_PUBLIC_NYOTA_ACCOMMODATION_AMBIENCE_IMAGE || wp + "nyota-gallery/set-6/IMG_4437-scaled.jpg"),
  standard: curated.standard.path,
  standardSecondary: curated.standardSecondary.path,
  superior: curated.superior.path,
  superiorSecondary: curated.superiorSecondary.path,
  executive: curated.executive.path,
  executiveSecondary: curated.executiveSecondary.path,
  family: curated.family.path,
  familySecondary: curated.familySecondary.path,
  accommodation: process.env.NEXT_PUBLIC_NYOTA_ACCOMMODATION_HERO_IMAGE || wp + "nyota-gallery/set-7/IMG_4295.jpg",
  galleryDining: curated.galleryDining.path,
  galleryInterior: curated.galleryInterior.path,
  rates: process.env.NEXT_PUBLIC_NYOTA_RATE_SHEET_URL || wp + "2026/09/nyota-springs-rates-2026-2027.pdf",
  gallery: "https://gallery.nyotasprings.com/",
};

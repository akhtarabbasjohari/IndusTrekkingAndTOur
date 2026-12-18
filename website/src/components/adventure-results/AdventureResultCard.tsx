import { memo } from "react";
import AdventureCard from "@/components/cards/AdventureCard";

type AdventureCardItem = {
  image?:string;
  title: string;
  description: string;
  type: string;
  href: string;
  length: string;
  level: string;
  region: string;
  experiences: string[];
  levels: string[];
};

// Reuse the photographs already selected for Explore by Adventure Type.
// These represent categories and must not be presented as photos from a specific departure.
const categoryPhotos: Record<string, string> = {
  "expeditions": "/images/adventure-types/indus-expeditions.jpg",
  "trekking": "/images/adventure-types/indus-trekking.jpg",
  "climbing": "/images/adventure-types/indus-climbing.jpg",
  "tours": "/images/adventure-types/indus-tours.jpg"
};

const levelLabels: Record<string, string> = {
  beginner: "First-time adventurer",
  active: "Active traveler",
  trekker: "Experienced trekker",
  expert: "Technical climber",
};

function AdventureResultCard({ item, selectedLevel }: { item: AdventureCardItem; selectedLevel: string }) {
  const category = item.experiences[0] ?? "tours";
  const matchedLevel = selectedLevel !== "all" && item.levels.includes(selectedLevel) ? selectedLevel : (item.levels[0] ?? "active");
  const displayedLevel = selectedLevel!=="all"&&item.levels.includes(selectedLevel)?levelLabels[matchedLevel]??item.level:item.level||"Check requirements";
  const image = item.image ?? categoryPhotos[category] ?? "/images/indus-hero-photo.jpg";
  return <AdventureCard variant="premium" title={item.title} category={item.type} location={item.region} summary={item.description} image={image} href={item.href} duration={item.length} difficulty={displayedLevel} action="Discover Trip"/>;
}

export default memo(AdventureResultCard);

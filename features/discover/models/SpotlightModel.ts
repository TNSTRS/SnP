import type { SpotlightDTO } from "../dtos/SpotlightDTO";

const spotlightData: SpotlightDTO = {
  id: 1,
  title: "ENTER THE ARENA",
  subtitle: "THIS WEEK'S SPOTLIGHT",
  description:
    "Discover exciting challenges, explore new experiences, and earn rewards as you play.",
  category: "FEATURED EXPERIENCE",
  buttonText: "Explore Now",
};

export function getSpotlight(): SpotlightDTO {
  return spotlightData;
}
import { useMemo } from "react";
import { getSpotlight } from "../models/SpotlightModel";

export function useSpotlightController() {
  const spotlight = useMemo(() => getSpotlight(), []);

  return {
    spotlight,
  };
}
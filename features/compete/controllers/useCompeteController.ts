
"use client";

import { useMemo, useState } from "react";

import {
  getOpenChallenges,
  getCompletedChallenges,
} from "../models/ChallengeModel";

export type ChallengeTab = "OPEN" | "RESULTS";

export function useCompeteController() {
  const [activeTab, setActiveTab] =
    useState<ChallengeTab>("OPEN");

  const [favorites, setFavorites] = useState<number[]>([]);

  const openChallenges = useMemo(
    () => getOpenChallenges(),
    []
  );

  const completedChallenges = useMemo(
    () => getCompletedChallenges(),
    []
  );

  const challenges =
    activeTab === "OPEN"
      ? openChallenges
      : completedChallenges;

  function toggleFavorite(id: number) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return {
    activeTab,
    setActiveTab,
    challenges,
    openChallenges,
    completedChallenges,
    favorites,
    toggleFavorite,
  };
}

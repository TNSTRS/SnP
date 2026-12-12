import { useMemo } from "react";
import { getBossCompanion } from "../models/BossCompanionModel";

export function useBossCompanionController() {
  const companion = useMemo(() => getBossCompanion(), []);

  const xpPercentage =
    companion.requiredXP > 0
      ? Math.min(
          100,
          (companion.currentXP / companion.requiredXP) * 100
        )
      : 0;

  const remainingXP = Math.max(
    0,
    companion.requiredXP - companion.currentXP
  );

  return {
    companion,
    xpPercentage,
    remainingXP,
  };
}
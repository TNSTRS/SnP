import type { BossCompanionDTO } from "../dtos/BossCompanionDTO";

const companionData: BossCompanionDTO = {
  id: 1,
  name: "BOSSY",
  level: 4,
  currentXP: 750,
  requiredXP: 1000,
  bossCoins: 1240,
  avatar: "🧙‍♂️",
  title: "Rising Champion",
};

export function getBossCompanion(): BossCompanionDTO {
  return companionData;
}
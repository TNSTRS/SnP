export interface ChallengeDTO {
  id: number;
  title: string;
  description: string;
  gameType: string;
  entryFee: number;
  prizeValue: number;
  totalEntries: number;
  maxEntries: number;
  countdown: string;
  icon: string;

  status: "OPEN" | "COMPLETED";

  result?: string;
  prizeDescription: string;
  rules: string[];
  howToPlay: string[];
}

import type { ChallengeDTO } from "../dtos/ChallengeDTO";

const challenges: ChallengeDTO[] = [
  {
    id: 1,
    title: "Wireless Gaming Headset",
    description: "Win a premium wireless gaming headset.",
    gameType: "Memory Match",
    entryFee: 25,
    prizeValue: 2499,
    totalEntries: 8,
    maxEntries: 20,
    countdown: "02h 45m 12s",
    icon: "🎧",
    status: "OPEN",
    prizeDescription:
      "A premium wireless gaming headset for an immersive gaming experience.",
    rules: [
      "Each participant can enter according to the competition limit.",
      "Complete the assigned memory game.",
      "Only valid recorded scores will be accepted.",
      "The highest valid score wins.",
    ],
    howToPlay: [
      "Study the cards displayed on the screen.",
      "Select matching pairs.",
      "Complete all pairs as quickly as possible.",
      "Your score is based on accuracy and completion time.",
    ],
  },
  {
    id: 2,
    title: "Mechanical Gaming Keyboard",
    description: "Test your typing speed and win a gaming keyboard.",
    gameType: "Speed Tap",
    entryFee: 35,
    prizeValue: 3599,
    totalEntries: 12,
    maxEntries: 20,
    countdown: "05h 20m 30s",
    icon: "⌨️",
    status: "OPEN",
    prizeDescription:
      "A mechanical gaming keyboard designed for responsive gaming.",
    rules: [
      "Each participant must complete the speed challenge.",
      "Only valid recorded scores are accepted.",
      "The highest valid score wins.",
    ],
    howToPlay: [
      "Read the instruction displayed on the game screen.",
      "Tap the correct keys as quickly as possible.",
      "Avoid incorrect inputs.",
      "Submit your score when the round ends.",
    ],
  },
  {
    id: 3,
    title: "Gaming Mouse",
    description: "Challenge your reflexes and reaction speed.",
    gameType: "Reflex Rush",
    entryFee: 15,
    prizeValue: 1299,
    totalEntries: 5,
    maxEntries: 15,
    countdown: "01h 15m 40s",
    icon: "🖱️",
    status: "OPEN",
    prizeDescription:
      "A gaming mouse designed for accurate movement and quick reactions.",
    rules: [
      "Complete the reflex challenge before the deadline.",
      "Invalid attempts will not count.",
      "The highest valid score wins.",
    ],
    howToPlay: [
      "Wait for the visual signal.",
      "Click as quickly as possible when it appears.",
      "Repeat for all rounds.",
      "Your reaction time determines your score.",
    ],
  },
  {
    id: 4,
    title: "Gaming Controller",
    description: "Your previous competition result.",
    gameType: "Memory Match",
    entryFee: 20,
    prizeValue: 1999,
    totalEntries: 15,
    maxEntries: 15,
    countdown: "Completed",
    icon: "🎮",
    status: "COMPLETED",
    result: "Completed",
    prizeDescription: "Gaming controller competition.",
    rules: [],
    howToPlay: [],
  },
  {
  id: 5,
  title: "Gaming Headset Pro",
  description: "Compete to win a premium gaming headset.",
  gameType: "Speed Tap",
  entryFee: 30,
  prizeValue: 2999,
  totalEntries: 6,
  maxEntries: 20,
  countdown: "03h 20m 15s",
  icon: "🎧",
  status: "OPEN",
  prizeDescription: "Premium Gaming Headset",
  rules: [],
  howToPlay: [],
},
{
  id: 6,
  title: "RGB Gaming Mouse",
  description: "Test your reflexes and win a gaming mouse.",
  gameType: "Reflex Rush",
  entryFee: 20,
  prizeValue: 1599,
  totalEntries: 10,
  maxEntries: 20,
  countdown: "04h 10m 30s",
  icon: "🖱️",
  status: "OPEN",
  prizeDescription: "RGB Gaming Mouse",
  rules: [],
  howToPlay: [],
},
];

export function getChallenges(): ChallengeDTO[] {
  return challenges;
}

export function getChallengeById(
  id: number
): ChallengeDTO | undefined {
  return challenges.find((challenge) => challenge.id === id);
}

export function getOpenChallenges(): ChallengeDTO[] {
  return challenges.filter(
    (challenge) => challenge.status === "OPEN"
  );
}

export function getCompletedChallenges(): ChallengeDTO[] {
  return challenges.filter(
    (challenge) => challenge.status === "COMPLETED"
  );
}

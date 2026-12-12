
import { notFound } from "next/navigation";

import ChallengeDetails from "@/features/compete/components/ChallengeDetails";
import { getChallengeById } from "@/features/compete/models/ChallengeModel";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ChallengePage({
  params,
}: PageProps) {
  const { id } = await params;

  const challengeId = Number(id);

  if (!Number.isInteger(challengeId) || challengeId <= 0) {
    notFound();
  }

  const challenge = getChallengeById(challengeId);

  if (!challenge) {
    notFound();
  }

  return <ChallengeDetails challenge={challenge} />;
}

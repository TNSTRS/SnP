
import Link from "next/link";

import {
  ArrowLeft,
  Trophy,
  Clock,
  Users,
  Coins,
  Gift,
  Gamepad2,
  CheckCircle2,
} from "lucide-react";

import Card from "@/components/ui/Card";
import type { ChallengeDTO } from "../dtos/ChallengeDTO";

interface ChallengeDetailsProps {
  challenge: ChallengeDTO;
}

export default function ChallengeDetails({
  challenge,
}: ChallengeDetailsProps) {
  const progress =
    challenge.maxEntries > 0
      ? Math.min(
          100,
          (challenge.totalEntries / challenge.maxEntries) * 100
        )
      : 0;

  return (
    <main className="min-h-screen bg-[#100e17] px-5 py-8 text-white lg:px-12">

      <div className="mx-auto max-w-[1200px]">

        {/* Back */}
        <Link
          href="/compete"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#aaa3b5] transition hover:text-[#ffcf55]"
        >
          <ArrowLeft size={17} />
          Back to Compete
        </Link>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">

          {/* Challenge Information */}
          <Card>

            <div className="relative flex min-h-[300px] items-center justify-center bg-gradient-to-br from-[#49305f] via-[#30213f] to-[#191522]">

              <span className="text-9xl">
                {challenge.icon}
              </span>

              <span className="absolute left-5 top-5 rounded-md bg-[#ffcf55] px-3 py-1.5 text-[10px] font-black text-[#241a30]">
                {challenge.status}
              </span>

            </div>

            <div className="p-6">

              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-[#30243f] px-3 py-1.5 text-xs font-bold text-[#d39bea]">
                  {challenge.gameType}
                </span>

                <span className="text-xs text-[#aaa3b5]">
                  Challenge #{challenge.id}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-black md:text-4xl">
                {challenge.title}
              </h1>

              <p className="mt-3 text-sm leading-7 text-[#aaa3b5]">
                {challenge.description}
              </p>

              <div className="mt-8 border-t border-[#352b43] pt-6">

                <h2 className="flex items-center gap-2 font-bold">
                  <Gift size={18} className="text-[#ffcf55]" />
                  About the prize
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#aaa3b5]">
                  {challenge.prizeDescription}
                </p>

              </div>

            </div>

          </Card>

          {/* Competition Summary */}
          <Card className="p-6">

            <div className="flex items-center gap-2 text-[#ffcf55]">
              <Trophy size={19} />
              <span className="text-xs font-extrabold tracking-widest">
                COMPETITION SUMMARY
              </span>
            </div>

            <div className="mt-7 text-center">
              <p className="text-xs text-[#aaa3b5]">
                PRIZE VALUE
              </p>

              <h2 className="mt-2 text-4xl font-black text-[#ffcf55]">
                ₱{challenge.prizeValue.toLocaleString("en-PH")}
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">

              <div className="rounded-xl bg-[#292332] p-4">
                <Coins size={18} className="text-[#ffcf55]" />

                <p className="mt-3 text-[10px] text-[#aaa3b5]">
                  ENTRY FEE
                </p>

                <p className="mt-1 text-xl font-black">
                  ₱{challenge.entryFee}
                </p>
              </div>

              <div className="rounded-xl bg-[#292332] p-4">
                <Users size={18} className="text-[#d39bea]" />

                <p className="mt-3 text-[10px] text-[#aaa3b5]">
                  PARTICIPANTS
                </p>

                <p className="mt-1 text-xl font-black">
                  {challenge.totalEntries}/{challenge.maxEntries}
                </p>
              </div>

            </div>

            <div className="mt-6">

              <div className="mb-2 flex justify-between text-xs">
                <span className="text-[#aaa3b5]">
                  Competition capacity
                </span>

                <strong>
                  {Math.round(progress)}%
                </strong>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#393142]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#a16ad6] to-[#e2a1dc]"
                  style={{ width: `${progress}%` }}
                />
              </div>

            </div>

            <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#292332] p-4">
              <Clock size={20} className="text-[#ffcf55]" />

              <div>
                <p className="text-[10px] text-[#aaa3b5]">
                  TIME REMAINING
                </p>

                <p className="font-bold text-[#ffcf55]">
                  {challenge.countdown}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={challenge.status !== "OPEN"}
              className="mt-6 w-full rounded-xl bg-[#ffcf55] px-4 py-3 font-extrabold text-[#241a30] transition hover:bg-[#ffdc7e] disabled:cursor-not-allowed disabled:bg-[#494252] disabled:text-[#aaa3b5]"
            >
              {challenge.status === "OPEN"
                ? "Join Challenge"
                : "Competition Completed"}
            </button>

            <p className="mt-3 text-center text-[10px] text-[#aaa3b5]">
              Joining and payment are not yet connected.
            </p>

          </Card>

        </div>

        {/* Rules and Instructions */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <CheckCircle2 size={20} className="text-[#ffcf55]" />
              Competition Rules
            </h2>

            <div className="mt-5 space-y-4">

              {challenge.rules.map((rule, index) => (
                <div key={index} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#30243f] text-xs font-bold text-[#d39bea]">
                    {index + 1}
                  </span>

                  <p className="pt-1 text-sm leading-6 text-[#aaa3b5]">
                    {rule}
                  </p>
                </div>
              ))}

            </div>
          </Card>

          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <Gamepad2 size={20} className="text-[#d39bea]" />
              How to Play
            </h2>

            <div className="mt-5 space-y-4">

              {challenge.howToPlay.map((instruction, index) => (
                <div key={index} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#30243f] text-xs font-bold text-[#d39bea]">
                    {index + 1}
                  </span>

                  <p className="pt-1 text-sm leading-6 text-[#aaa3b5]">
                    {instruction}
                  </p>
                </div>
              ))}

            </div>
          </Card>

        </div>

      </div>
    </main>
  );
}

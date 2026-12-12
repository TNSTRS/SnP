
"use client";

import Link from "next/link";
import {
  Heart,
  Clock,
  Users,
  ArrowRight,
} from "lucide-react";

import Card from "@/components/ui/Card";
import { ChallengeDTO } from "../dtos/ChallengeDTO";

interface ChallengeCardProps {
  challenge: ChallengeDTO;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export default function ChallengeCard({
  challenge,
  isFavorite,
  onToggleFavorite,
}: ChallengeCardProps) {
  const progress =
    challenge.maxEntries > 0
      ? Math.min(
          100,
          (challenge.totalEntries / challenge.maxEntries) * 100
        )
      : 0;

  const isOpen = challenge.status === "OPEN";

  return (
    <Card className="group transition duration-300 hover:-translate-y-1 hover:border-[#74528f]">

      {/* Card Image */}
      <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-[#38274d] to-[#191522]">

        <span className="text-7xl transition duration-300 group-hover:scale-110">
          {challenge.icon}
        </span>

        <span className="absolute left-4 top-4 rounded-md bg-[#ffcf55] px-3 py-1 text-[9px] font-black text-[#241a30]">
          {isOpen ? "OPEN CHALLENGE" : "COMPLETED"}
        </span>

        <button
          type="button"
          onClick={() => onToggleFavorite(challenge.id)}
          aria-label="Toggle favorite"
          aria-pressed={isFavorite}
          className="absolute right-4 top-4 rounded-full bg-black/30 p-2 text-white transition hover:bg-black/60"
        >
          <Heart
            size={18}
            className={
              isFavorite
                ? "fill-pink-500 text-pink-500"
                : ""
            }
          />
        </button>

        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md bg-black/40 px-3 py-2 text-xs text-white">
          <Clock size={14} className="text-[#ffcf55]" />
          {challenge.countdown}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">

        <div className="flex items-center justify-between">
          <span className="rounded-md bg-[#30243f] px-2 py-1 text-[9px] font-bold text-[#d39bea]">
            {challenge.gameType}
          </span>

          <span className="text-xs text-[#9d96ad]">
            {challenge.totalEntries}/{challenge.maxEntries} players
          </span>
        </div>

        <h3 className="mt-4 text-lg font-extrabold text-white">
          {challenge.title}
        </h3>

        <p className="mt-1 text-xs leading-5 text-[#9d96ad]">
          {challenge.description}
        </p>

        {/* Entry Fee and Prize */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#292332] p-3">
            <span className="text-[10px] text-[#9d96ad]">
              ENTRY FEE
            </span>
            <p className="mt-1 text-lg font-black text-[#ffcf55]">
              ₱{challenge.entryFee.toLocaleString("en-PH")}
            </p>
          </div>

          <div className="rounded-xl bg-[#292332] p-3">
            <span className="text-[10px] text-[#9d96ad]">
              PRIZE VALUE
            </span>
            <p className="mt-1 text-lg font-black text-white">
              ₱{challenge.prizeValue.toLocaleString("en-PH")}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-[#9d96ad]">
              <Users size={14} />
              Competition entries
            </span>

            <strong className="text-white">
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

        {/* Action */}
        <Link
          href={`/compete/${challenge.id}`}
          aria-disabled={!isOpen}
          onClick={(event) => {
            if (!isOpen) event.preventDefault();
          }}
          className={`mt-5 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-extrabold transition ${
            isOpen
              ? "bg-[#ffcf55] text-[#241a30] hover:bg-[#ffdc7e]"
              : "cursor-not-allowed bg-[#494252] text-[#aaa3b5]"
          }`}
        >
          <span>{isOpen ? "View challenge" : "Completed"}</span>
          <ArrowRight size={17} />
        </Link>

      </div>
    </Card>
  );
}

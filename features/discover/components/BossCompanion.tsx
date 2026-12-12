"use client";

import {
  Coins,
  Crown,
  Heart,
  Sparkles,
  Zap,
} from "lucide-react";

import { useBossCompanionController } from "../controllers/useBossCompanionController";

export default function BossCompanion() {
  const {
    companion,
    xpPercentage,
    remainingXP,
  } = useBossCompanionController();

  return (
    <section className="rounded-2xl border border-[#302a3e] bg-gradient-to-br from-[#211b30] to-[#171620] p-6">

      {/* HEADER */}
      <div>
        <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-widest text-[#ffcf55]">
          <Sparkles size={14} />
          YOUR COMPANION
        </span>

        <h2 className="mt-2 text-xl font-extrabold text-white">
          Boss Companion
        </h2>
      </div>

      {/* CHARACTER */}
      <div className="relative flex min-h-[190px] flex-col items-center justify-center">

        <div className="absolute h-36 w-36 rounded-full bg-[#a98adf]/20 blur-2xl" />

        <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-2 border-[#a98adf]/50 bg-gradient-to-br from-[#47325f] to-[#241b35] text-7xl shadow-xl">
          {companion.avatar}
        </div>

        <div className="relative -mt-3 flex items-center gap-2 rounded-full bg-[#392b22] px-4 py-2 text-[10px] font-extrabold tracking-wider text-[#ffcf55]">
          <Crown size={13} />
          LEVEL {companion.level}
        </div>

      </div>

      {/* COMPANION INFORMATION */}
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-black text-white">
          {companion.name}
        </h3>

        <span className="mt-1 block text-xs text-[#a6a0b5]">
          {companion.title}
        </span>
      </div>

      {/* EXPERIENCE */}
      <div className="border-t border-[#302a3e] py-5">

        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wider text-[#a6a0b5]">
            <Zap size={15} />
            EXPERIENCE
          </span>

          <strong className="text-[11px] text-white">
            {companion.currentXP.toLocaleString()} /{" "}
            {companion.requiredXP.toLocaleString()} XP
          </strong>
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-[#332b40]"
          role="progressbar"
          aria-label="Experience progress"
          aria-valuenow={Math.round(xpPercentage)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#9670d5] to-[#d39bea] transition-all duration-500"
            style={{ width: `${xpPercentage}%` }}
          />
        </div>

        <div className="mt-2 flex justify-between gap-2 text-[10px] text-[#a6a0b5]">
          <span>{Math.round(xpPercentage)}% completed</span>
          <span>{remainingXP.toLocaleString()} XP remaining</span>
        </div>

      </div>

      {/* BOSS COINS */}
      <div className="flex items-center gap-3 rounded-xl border border-[#ffcf55]/20 bg-[#ffcf55]/5 p-4">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ffcf55]/15 text-[#ffcf55]">
          <Coins size={21} />
        </div>

        <div className="flex-1">
          <small className="block text-[9px] font-bold tracking-wider text-[#a6a0b5]">
            BOSS COINS
          </small>

          <strong className="text-xl text-[#ffcf55]">
            {companion.bossCoins.toLocaleString()}
          </strong>
        </div>

      </div>

      {/* FOOTER */}
      <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-[#a6a0b5]">
        <Heart size={14} />
        Keep playing and grow your companion!
      </div>

    </section>
  );
}
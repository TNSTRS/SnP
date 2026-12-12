"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useSpotlightController } from "../controllers/useSpotlightController";

export default function Spotlight() {
  const { spotlight } = useSpotlightController();

  return (
    <section className="relative flex min-h-[390px] items-center overflow-hidden rounded-2xl border border-[#44345e] bg-[radial-gradient(circle_at_80%_50%,#60428d_0%,transparent_35%),linear-gradient(120deg,#21172f,#38244e_60%,#241a36)] p-8 md:p-12">

      <div className="relative z-10 max-w-xl">

        <div className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[2px] text-[#ffcf55]">
          <Sparkles size={15} />
          {spotlight.subtitle}
        </div>

        <span className="text-xs font-bold tracking-[2px] text-[#f59bcf]">
          {spotlight.category}
        </span>

        <h1 className="mt-3 text-4xl font-black tracking-tight text-white md:text-6xl">
          {spotlight.title}
        </h1>

        <p className="mt-5 max-w-md text-sm leading-7 text-[#d0c7dc]">
          {spotlight.description}
        </p>

        <button
          type="button"
          className="mt-7 flex items-center gap-3 rounded-lg bg-[#ffcf55] px-6 py-3.5 text-sm font-extrabold text-[#21172f] transition hover:-translate-y-1 hover:bg-[#ffda7c]"
        >
          {spotlight.buttonText}
          <ArrowRight size={18} />
        </button>

      </div>

      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 text-[150px] text-[#ffcf55] opacity-70">
        ✦
      </div>

    </section>
  );
}   
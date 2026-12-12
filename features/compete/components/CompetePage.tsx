
"use client";

import {
  Trophy,
  Sparkles,
} from "lucide-react";

import Card from "@/components/ui/Card";

import ChallengeCard from "./ChallengeCard";
import HowCompetingWorks from "./HowCompetingWorks";

import { useCompeteController } from "../controllers/useCompeteController";

export default function CompetePage() {
  const {
    activeTab,
    setActiveTab,
    challenges,
    openChallenges,
    completedChallenges,
    favorites,
    toggleFavorite,
  } = useCompeteController();

  return (
    <main className="min-h-screen bg-[#100e17] px-5 py-8 text-white lg:px-12">

      <div className="mx-auto max-w-[1500px]">

        {/* Page Header */}
        <section>
          <div className="flex items-center gap-2 text-xs font-extrabold tracking-[3px] text-[#ffcf55]">
            <Trophy size={16} />
            THE ARENA · COMPETITIONS
          </div>

          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>
              <h1 className="text-4xl font-black tracking-tight md:text-5xl">
                Big prizes.{" "}
                <span className="text-[#d39bea]">
                  Your best game.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#aaa3b5]">
                Choose a prize, learn the rules, and test your skills.
                Explore exciting challenges and earn rewards.
              </p>
            </div>

            <Card className="flex items-center gap-3 px-5 py-4">
              <Sparkles size={20} className="text-[#ffcf55]" />

              <span className="text-xs font-bold text-[#ffcf55]">
                YOUR NEXT WIN STARTS HERE
              </span>
            </Card>

          </div>
        </section>

        {/* Instructions */}
        <HowCompetingWorks />

        {/* Challenge Section */}
        <section className="mt-10">

          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#352b43]">

            <div className="flex gap-7">

              <button
                type="button"
                onClick={() => setActiveTab("OPEN")}
                className={`border-b-2 pb-4 text-sm font-bold transition ${
                  activeTab === "OPEN"
                    ? "border-[#ffcf55] text-[#ffcf55]"
                    : "border-transparent text-[#9d96ad] hover:text-white"
                }`}
              >
                Open Challenges ({openChallenges.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("RESULTS")}
                className={`border-b-2 pb-4 text-sm font-bold transition ${
                  activeTab === "RESULTS"
                    ? "border-[#ffcf55] text-[#ffcf55]"
                    : "border-transparent text-[#9d96ad] hover:text-white"
                }`}
              >
                Results ({completedChallenges.length})
              </button>

            </div>

            <span className="pb-4 text-xs text-[#9d96ad]">
              {challenges.length} competitions
            </span>

          </div>

          {/* Dynamic Cards */}
          {challenges.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {challenges.map((challenge) => (
                    <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    isFavorite={favorites.includes(challenge.id)}
                    onToggleFavorite={toggleFavorite}
                    />
                ))}
                </div>
          ) : (
            <Card className="mt-6 p-12 text-center">
              <Trophy
                size={38}
                className="mx-auto text-[#9d96ad]"
              />

              <h2 className="mt-4 font-bold text-white">
                No competitions available
              </h2>

              <p className="mt-2 text-sm text-[#9d96ad]">
                Check back later for new challenges.
              </p>
            </Card>
          )}

        </section>

      </div>
    </main>
  );
}

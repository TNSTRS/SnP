
import { Gamepad2, Trophy, Gift } from "lucide-react";
import Card from "@/components/ui/Card";

const steps = [
  {
    id: 1,
    title: "Choose a Challenge",
    description: "Browse available challenges and select the prize you want to win.",
    icon: Gamepad2,
  },
  {
    id: 2,
    title: "Play the Game",
    description: "Pay the entry fee and compete against other players.",
    icon: Trophy,
  },
  {
    id: 3,
    title: "Win Rewards",
    description: "Show your skills and win exciting gaming rewards.",
    icon: Gift,
  },
];

export default function HowCompetingWorks() {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-extrabold text-white">
        How Competing Works
      </h2>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div key={step.id} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#30243f] text-[#ffcf55]">
                <Icon size={24} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#9d96ad]">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

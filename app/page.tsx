import BossCompanion from "@/features/discover/components/BossCompanion";
import Spotlight from "@/features/discover/components/Spotlight";



export default function DiscoverPage() {
  return (
    <main className="mx-auto max-w-[1600px] px-5 py-8 lg:px-12">
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.7fr_0.8fr]">
        <Spotlight />
        <BossCompanion />
        <p>Than</p>
      </div>
    </main>
  );
}
import ProgressBar from "@/components/ProgressBar";
import HeroCarbonLife from "@/components/HeroCarbonLife";
import CarbonSiliconComparison from "@/components/CarbonSiliconComparison";
import TetravalentCarbonBuilder from "@/components/TetravalentCarbonBuilder";
import BiomoleculeGallery from "@/components/BiomoleculeGallery";
import OxygenWasteSimulator from "@/components/OxygenWasteSimulator";
import ConclusionInfographic from "@/components/ConclusionInfographic";

export default function Home() {
  return (
    <>
      <ProgressBar />
      <main>
        <HeroCarbonLife />
        <CarbonSiliconComparison />
        <TetravalentCarbonBuilder />
        <BiomoleculeGallery />
        <OxygenWasteSimulator />
        <ConclusionInfographic />
      </main>
      <footer className="bg-slate-950 border-t border-slate-800/60 py-8 text-center text-slate-500 text-sm">
        <p>탄소 기반 생명의 화학 · 인터랙티브 과학 다큐</p>
        <p className="mt-1 text-xs">과학적 정확성을 위해 노력했지만, 교육용 단순화가 포함되어 있습니다.</p>
      </footer>
    </>
  );
}

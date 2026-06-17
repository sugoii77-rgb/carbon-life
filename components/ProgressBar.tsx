"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "comparison", label: "탄소 vs 규소" },
  { id: "builder", label: "네 개 팔" },
  { id: "gallery", label: "생체분자" },
  { id: "waste", label: "산소 폐기물" },
  { id: "conclusion", label: "결론" },
];

export default function ProgressBar() {
  const [active, setActive] = useState<string | null>(null);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollPct(pct);

      for (const s of [...SECTIONS].reverse()) {
        const el2 = document.getElementById(s.id);
        if (el2 && el2.getBoundingClientRect().top <= window.innerHeight / 2) {
          setActive(s.id);
          return;
        }
      }
      setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-sm border-b border-slate-800/60">
      {/* scroll progress */}
      <div className="h-0.5 bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-100"
          style={{ width: `${scrollPct}%` }}
          role="progressbar"
          aria-valuenow={Math.round(scrollPct)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="페이지 읽기 진행률"
        />
      </div>
      {/* section nav */}
      <nav className="flex items-center justify-center gap-1 px-4 py-2 overflow-x-auto" aria-label="섹션 탐색">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            aria-label={`${s.label} 섹션으로 이동`}
            aria-current={active === s.id ? "true" : undefined}
            className={`text-xs px-3 py-1 rounded-full whitespace-nowrap transition-all duration-200 ${
              active === s.id
                ? "bg-emerald-500/20 text-emerald-400 font-semibold"
                : "text-slate-500 hover:text-slate-300 hover:bg-slate-800"
            }`}
          >
            {s.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function HeroCarbonLife() {
  const [siliconStage, setSiliconStage] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSiliconStage((s) => (s + 1) % 4);
    }, 1800);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById("comparison");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4 pt-20 pb-10">
      {/* background stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 z-10"
      >
        <div className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm px-4 py-1 rounded-full mb-4 font-mono">
          과학 다큐 인터랙티브
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
          왜 우리는{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            탄소
          </span>{" "}
          생명체인가?
        </h1>
        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          탄소의{" "}
          <span className="text-emerald-400 font-semibold">네 개 팔(4가 결합성)</span>이 지방, 단백질, DNA, 생명을
          만든다. 규소도 네 개 팔이 있지만 지구의 산소 환경에서는{" "}
          <span className="text-amber-400 font-semibold">모래</span>가 된다.
        </p>
      </motion.div>

      {/* Atom visual comparison */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 z-10 mb-12 w-full max-w-3xl">
        {/* Carbon atom */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <div className="relative w-48 h-48">
            {/* center atom */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/50"
              >
                <span className="text-white font-bold text-2xl">C</span>
              </motion.div>
            </div>
            {/* 4 arms */}
            {[
              { top: "4px", left: "50%", transform: "translateX(-50%)", label: "H" },
              { bottom: "4px", left: "50%", transform: "translateX(-50%)", label: "C" },
              { left: "4px", top: "50%", transform: "translateY(-50%)", label: "O" },
              { right: "4px", top: "50%", transform: "translateY(-50%)", label: "N" },
            ].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute flex items-center justify-center"
                style={{ ...pos }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
              >
                <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-emerald-400/60 flex items-center justify-center text-emerald-300 text-sm font-bold">
                  {["H", "C", "O", "N"][i]}
                </div>
              </motion.div>
            ))}
            {/* connecting lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 192 192">
              <line x1="96" y1="96" x2="96" y2="20" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
              <line x1="96" y1="96" x2="96" y2="172" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
              <line x1="96" y1="96" x2="20" y2="96" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
              <line x1="96" y1="96" x2="172" y2="96" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
            </svg>
          </div>
          <div className="mt-3 text-center">
            <div className="text-emerald-400 font-bold text-lg">탄소 (C)</div>
            <div className="text-slate-400 text-sm">4가 결합성 · 생명의 골격</div>
            <div className="mt-2 flex gap-1 justify-center flex-wrap">
              {["CO₂ 기체", "긴 사슬 가능", "유연한 구조"].map((t) => (
                <span key={t} className="bg-emerald-500/20 text-emerald-300 text-xs px-2 py-0.5 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="text-slate-500 text-3xl font-light hidden md:block">vs</div>

        {/* Silicon atom with animation */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="flex flex-col items-center"
        >
          <div className="relative w-48 h-48">
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-slate-500 to-stone-600 flex items-center justify-center shadow-lg shadow-stone-500/30"
              >
                <span className="text-white font-bold text-2xl">Si</span>
              </motion.div>
            </div>
            {/* Si O arms turning to SiO2 */}
            {[0, 1, 2, 3].map((i) => {
              const positions = [
                { top: "4px", left: "50%", transform: "translateX(-50%)" },
                { bottom: "4px", left: "50%", transform: "translateX(-50%)" },
                { left: "4px", top: "50%", transform: "translateY(-50%)" },
                { right: "4px", top: "50%", transform: "translateY(-50%)" },
              ];
              const bonded = i <= siliconStage;
              return (
                <motion.div
                  key={i}
                  className="absolute flex items-center justify-center"
                  style={{ ...positions[i] }}
                  animate={{ scale: bonded ? 1.15 : 1 }}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-700 ${
                      bonded
                        ? "bg-amber-700/60 border-amber-500/80 text-amber-200"
                        : "bg-slate-700 border-slate-500/60 text-slate-300"
                    }`}
                  >
                    O
                  </div>
                </motion.div>
              );
            })}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 192 192">
              {[
                [96, 96, 96, 20],
                [96, 96, 96, 172],
                [96, 96, 20, 96],
                [96, 96, 172, 96],
              ].map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={i <= siliconStage ? "#f59e0b" : "#64748b"}
                  strokeWidth="2"
                  strokeOpacity={i <= siliconStage ? 0.8 : 0.3}
                  style={{ transition: "stroke 0.7s, stroke-opacity 0.7s" }}
                />
              ))}
            </svg>
            {/* SiO2 label that grows */}
            {siliconStage >= 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-amber-900/80 border border-amber-600/60 text-amber-300 text-xs px-2 py-0.5 rounded-full whitespace-nowrap"
              >
                SiO₂ 고체 생성!
              </motion.div>
            )}
          </div>
          <div className="mt-6 text-center">
            <div className="text-stone-400 font-bold text-lg">규소 (Si)</div>
            <div className="text-slate-400 text-sm">4가 결합성 · 산소와 굳어짐</div>
            <div className="mt-2 flex gap-1 justify-center flex-wrap">
              {["SiO₂ 고체", "실리카/모래", "배출 어려움"].map((t) => (
                <span key={t} className="bg-amber-900/30 text-amber-400 text-xs px-2 py-0.5 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        onClick={scrollToNext}
        aria-label="탄소 vs 규소 실험 시작하기"
        className="z-10 group bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white font-bold px-8 py-4 rounded-2xl text-lg shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/50"
      >
        탄소 vs 규소 실험 시작 ↓
      </motion.button>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  delay: number;
}

export default function CarbonSiliconComparison() {
  const [activated, setActivated] = useState(false);
  const [carbonBubbles, setCarbonBubbles] = useState<Particle[]>([]);
  const [siliconParticles, setSiliconParticles] = useState<Particle[]>([]);

  const handleO2 = () => {
    setActivated(true);
    const bubbles: Particle[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 80 - 40,
      delay: i * 0.15,
    }));
    const sand: Particle[] = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      x: Math.random() * 60 - 30,
      delay: i * 0.12,
    }));
    setCarbonBubbles(bubbles);
    setSiliconParticles(sand);
  };

  const handleReset = () => {
    setActivated(false);
    setCarbonBubbles([]);
    setSiliconParticles([]);
  };

  const carbonProps = [
    { icon: "⚛️", text: "원자기호 C · 원자번호 6" },
    { icon: "🤝", text: "결합팔 4개 (4가 결합성)" },
    { icon: "🔗", text: "C-C 긴 사슬 형성 가능" },
    { icon: "⭕", text: "고리 구조 형성 가능" },
    { icon: "💧", text: "물 속 생화학에 유리" },
    { icon: "💨", text: "산화 폐기물: CO₂ 기체" },
  ];

  const siliconProps = [
    { icon: "⚛️", text: "원자기호 Si · 원자번호 14" },
    { icon: "🤝", text: "결합팔 4개 (4가 결합성)" },
    { icon: "⚠️", text: "Si-Si 사슬 - 생명 조건에 불리" },
    { icon: "🔩", text: "산소와 매우 강하게 결합" },
    { icon: "🪨", text: "Si-O-Si 네트워크 형성" },
    { icon: "🏖️", text: "산화 폐기물: SiO₂ 고체" },
  ];

  return (
    <section id="comparison" className="py-20 px-4 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            탄소 <span className="text-slate-500">vs</span> 규소
          </h2>
          <p className="text-slate-400 text-lg">둘 다 팔이 4개지만, 산소 많은 지구에서 운명이 갈린다</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Carbon Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-b from-emerald-950/60 to-slate-900 border border-emerald-500/30 rounded-3xl p-6 overflow-hidden"
          >
            <div className="absolute top-3 right-3 bg-emerald-500/20 text-emerald-300 text-xs px-2 py-0.5 rounded-full">
              생명의 선택 ✓
            </div>
            <div className="text-6xl font-black text-emerald-400 mb-1">C</div>
            <div className="text-white font-bold text-xl mb-4">탄소 Carbon</div>
            <ul className="space-y-2">
              {carbonProps.map((p, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                  <span>{p.icon}</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>

            {/* CO2 bubbles animation area */}
            <div className="relative h-24 mt-4 rounded-xl bg-slate-800/50 overflow-hidden flex items-end justify-center">
              <div className="text-slate-500 text-xs mb-2 text-center absolute bottom-1 w-full">O₂와 반응하면...</div>
              <AnimatePresence>
                {activated &&
                  carbonBubbles.map((b) => (
                    <motion.div
                      key={b.id}
                      initial={{ opacity: 1, y: 0, x: b.x, scale: 0.5 }}
                      animate={{ opacity: 0, y: -90, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.5, delay: b.delay, ease: "easeOut" }}
                      className="absolute bottom-2 text-sm font-bold text-cyan-300 pointer-events-none"
                    >
                      CO₂
                    </motion.div>
                  ))}
              </AnimatePresence>
              {activated && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute bottom-6 text-emerald-400 text-xs font-semibold"
                >
                  💨 기체로 배출!
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Silicon Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-b from-stone-950/60 to-slate-900 border border-stone-500/30 rounded-3xl p-6 overflow-hidden"
          >
            <div className="absolute top-3 right-3 bg-stone-500/20 text-stone-300 text-xs px-2 py-0.5 rounded-full">
              지구 환경에 불리 ✗
            </div>
            <div className="text-6xl font-black text-stone-400 mb-1">Si</div>
            <div className="text-white font-bold text-xl mb-4">규소 Silicon</div>
            <ul className="space-y-2">
              {siliconProps.map((p, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                  <span>{p.icon}</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>

            {/* SiO2 sand accumulation area */}
            <div className="relative h-24 mt-4 rounded-xl bg-slate-800/50 overflow-hidden flex items-end justify-center">
              <div className="text-slate-500 text-xs mt-2 text-center absolute top-1 w-full">O₂와 반응하면...</div>
              <AnimatePresence>
                {activated &&
                  siliconParticles.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: -20, x: p.x, scale: 0.3 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.8, delay: p.delay, ease: "easeIn" }}
                      className="absolute bottom-1 text-xs font-bold text-amber-600 pointer-events-none"
                      style={{ left: `${30 + p.id * 5}%` }}
                    >
                      ▪
                    </motion.div>
                  ))}
              </AnimatePresence>
              {activated && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="absolute top-6 text-amber-400 text-xs font-semibold text-center px-2"
                >
                  🪨 SiO₂ 고체 침적!
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        {/* O2 button */}
        <div className="flex flex-col items-center gap-4">
          {!activated ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleO2}
              aria-label="O₂(산소) 반응 시뮬레이션 시작"
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold px-8 py-3 rounded-xl text-lg shadow-lg shadow-blue-500/30 transition-all"
            >
              ⚗️ O₂ 반응 시뮬레이션
            </motion.button>
          ) : (
            <button
              onClick={handleReset}
              aria-label="시뮬레이션 초기화"
              className="text-slate-400 hover:text-slate-200 underline text-sm transition-colors"
            >
              다시 초기화
            </button>
          )}

          <AnimatePresence>
            {activated && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="max-w-2xl text-center bg-slate-800/80 border border-slate-600/50 rounded-2xl px-6 py-4"
              >
                <p className="text-slate-200 text-base leading-relaxed">
                  💡{" "}
                  <span className="text-emerald-400 font-semibold">
                    탄소는 CO₂ 기체로 숨으로 버릴 수 있지만
                  </span>
                  ,{" "}
                  <span className="text-amber-400 font-semibold">
                    규소는 SiO₂ 고체(모래/실리카)가 몸 안에 축적되는 문제
                  </span>
                  가 생긴다.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

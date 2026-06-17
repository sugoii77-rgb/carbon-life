"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Mode = "idle" | "carbon" | "silicon";

interface Bubble {
  id: number;
  x: number;
  delay: number;
  size: number;
}

interface SandParticle {
  id: number;
  x: number;
  delay: number;
}

export default function OxygenWasteSimulator() {
  const [mode, setMode] = useState<Mode>("idle");
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [sandParticles, setSandParticles] = useState<SandParticle[]>([]);

  const runCarbon = () => {
    setMode("carbon");
    setBubbles(
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 120,
        delay: i * 0.15,
        size: Math.random() * 16 + 10,
      }))
    );
  };

  const runSilicon = () => {
    setMode("silicon");
    setSandParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 140,
        delay: i * 0.1,
      }))
    );
  };

  const reset = () => {
    setMode("idle");
    setBubbles([]);
    setSandParticles([]);
  };

  return (
    <section id="waste" className="py-20 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            산소 많은 지구에서 <span className="text-cyan-400">폐기물</span>을 어떻게 버릴까?
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            생명은 분자를 만들기 쉬워야 하고, <strong className="text-white">폐기물도 버리기 쉬워야 한다.</strong>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Carbon life */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 border border-emerald-500/30 rounded-3xl p-6"
          >
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">🧬</div>
              <h3 className="text-emerald-400 font-bold text-lg">탄소 기반 생명체</h3>
              <div className="text-slate-400 text-sm mt-1 font-mono">
                포도당 + O₂ → CO₂ + H₂O + 에너지
              </div>
            </div>

            {/* Animation stage */}
            <div className="relative h-40 bg-slate-800/60 rounded-2xl overflow-hidden flex items-end justify-center">
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-emerald-600 to-cyan-700 flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/30">
                😮‍💨
              </div>

              <AnimatePresence>
                {mode === "carbon" &&
                  bubbles.map((b) => (
                    <motion.div
                      key={b.id}
                      initial={{ opacity: 0.9, y: 0, x: b.x, scale: 0.4 }}
                      animate={{ opacity: 0, y: -160, scale: 1 }}
                      transition={{ duration: 2, delay: b.delay, ease: "easeOut" }}
                      className="absolute bottom-16 rounded-full border border-cyan-400/60 bg-cyan-500/20 flex items-center justify-center pointer-events-none"
                      style={{ width: b.size, height: b.size, fontSize: b.size * 0.4 }}
                      aria-hidden="true"
                    >
                      <span className="text-cyan-300 font-bold text-[8px]">CO₂</span>
                    </motion.div>
                  ))}
              </AnimatePresence>

              {mode === "carbon" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="absolute top-3 right-3 bg-emerald-500/20 text-emerald-300 text-xs px-2 py-1 rounded-full"
                >
                  💨 폐로 배출 완료!
                </motion.div>
              )}
            </div>

            <div className="mt-4 text-slate-300 text-sm leading-relaxed">
              CO₂는 <span className="text-emerald-400 font-semibold">기체</span>라 혈액에 녹거나
              폐를 통해 쉽게 배출된다. 대사 폐기물 처리가 간단하다.
            </div>
          </motion.div>

          {/* Silicon life */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 border border-amber-700/30 rounded-3xl p-6"
          >
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">🤖</div>
              <h3 className="text-amber-400 font-bold text-lg">규소 기반 생명체 (SF 상상)</h3>
              <div className="text-slate-400 text-sm mt-1 font-mono">
                규소 연료 + O₂ → SiO₂ + 에너지
              </div>
              <div className="inline-block mt-1 bg-amber-900/40 text-amber-500 text-xs px-2 py-0.5 rounded-full">
                ※ 과학적 SF 상상
              </div>
            </div>

            {/* Animation stage */}
            <div className="relative h-40 bg-slate-800/60 rounded-2xl overflow-hidden flex items-end justify-center">
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-stone-600 to-slate-700 flex items-center justify-center text-2xl shadow-lg shadow-stone-500/20">
                😤
              </div>

              {/* Sand accumulation */}
              <AnimatePresence>
                {mode === "silicon" &&
                  sandParticles.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: -60, x: p.x, scale: 0.3 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.7, delay: p.delay, ease: "easeIn" }}
                      className="absolute bottom-0 pointer-events-none"
                      style={{ left: `${20 + (p.id % 16) * 4}%` }}
                      aria-hidden="true"
                    >
                      <div className="w-3 h-3 bg-amber-700/80 rounded-sm border border-amber-600/60" />
                    </motion.div>
                  ))}
              </AnimatePresence>

              {mode === "silicon" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="absolute top-3 left-3 bg-red-900/40 text-red-300 text-xs px-2 py-1 rounded-full"
                >
                  🪨 SiO₂ 모래 축적!
                </motion.div>
              )}
            </div>

            <div className="mt-4 text-slate-300 text-sm leading-relaxed">
              SiO₂는 <span className="text-amber-400 font-semibold">고체(실리카/모래/유리)</span>라
              몸 안에 축적되거나 기침으로 모래를 뱉어야 한다. 대사가 극히 어렵다.
            </div>
          </motion.div>
        </div>

        {/* Control buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={runCarbon}
            disabled={mode === "carbon"}
            aria-label="탄소 생명체 호흡 시뮬레이션"
            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            🧬 탄소 생명체 호흡
          </button>
          <button
            onClick={runSilicon}
            disabled={mode === "silicon"}
            aria-label="규소 생명체 대사 시뮬레이션"
            className="bg-amber-700 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            🤖 규소 생명체 대사
          </button>
          {mode !== "idle" && (
            <button
              onClick={reset}
              aria-label="시뮬레이션 초기화"
              className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              초기화
            </button>
          )}
        </div>

        {/* Key message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-emerald-950/60 to-cyan-950/60 border border-emerald-500/20 rounded-2xl p-6 text-center"
        >
          <p className="text-lg text-slate-200 leading-relaxed">
            <span className="text-emerald-400 font-bold">
              "생명은 분자를 만들기 쉬워야 하고, 폐기물도 버리기 쉬워야 한다.
            </span>
            <br />
            <span className="text-cyan-400 font-bold">지구에서 탄소는 둘 다 잘했다."</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

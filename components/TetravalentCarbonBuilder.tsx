"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type AtomType = "H" | "C" | "O" | "N" | null;
type Slot = 0 | 1 | 2 | 3;

interface MoleculeResult {
  name: string;
  formula: string;
  role: string;
  color: string;
}

const ATOM_COLORS: Record<NonNullable<AtomType>, string> = {
  H: "bg-slate-600 border-slate-400 text-slate-200",
  C: "bg-emerald-700 border-emerald-400 text-emerald-100",
  O: "bg-red-800 border-red-400 text-red-100",
  N: "bg-blue-800 border-blue-400 text-blue-100",
};

const ATOM_LABELS: Record<NonNullable<AtomType>, string> = {
  H: "수소",
  C: "탄소",
  O: "산소",
  N: "질소",
};

function getMoleculeResult(slots: (AtomType)[]): MoleculeResult | null {
  const s = [...slots];
  const counts: Record<string, number> = {};
  s.forEach((a) => { if (a) counts[a] = (counts[a] || 0) + 1; });

  if (counts.H === 4) return { name: "메테인 (CH₄)", formula: "CH₄", role: "가장 단순한 탄소 분자, 천연가스 성분", color: "text-slate-300" };
  if (counts.H === 3 && counts.O === 1) return { name: "메탄올 (CH₃OH)", formula: "CH₃OH", role: "탄소-산소 결합의 시작, 당/알코올/생화학의 출발", color: "text-red-300" };
  if (counts.H === 2 && counts.N === 1 && counts.O === 1) return { name: "아미노산 전구체", formula: "C(-NH₂)(-OH)(-H)(-H)", role: "아미노기 + 산소 결합 → 아미노산 구조의 기초", color: "text-blue-300" };
  if (counts.H === 2 && counts.C === 2) return { name: "탄소 사슬 (C-C-C)", formula: "C₃H₂...", role: "지방산 사슬의 출발, 더 길어질수록 지방이 됨", color: "text-emerald-300" };
  if (counts.C === 4) return { name: "다이아몬드 단위 (C₄)", formula: "C-C-C-C", role: "탄소만으로 이루어진 네트워크, 다이아몬드 구조의 기본", color: "text-cyan-300" };
  if (counts.H === 3 && counts.N === 1) return { name: "아민 (CH₃NH₂)", formula: "CH₃NH₂", role: "아미노기 결합, 단백질·아미노산의 핵심 구성", color: "text-blue-300" };
  if (counts.H === 1 && counts.O === 1 && counts.N === 1 && counts.C === 1) return { name: "아미노산 중심 탄소", formula: "C(-H)(-NH₂)(-COOH)(-R)", role: "단백질 블록! 4방향 결합이 아미노산 구조 그 자체", color: "text-purple-300" };
  if (counts.N === 2 && counts.H === 2) return { name: "요소 전구체", formula: "(NH₂)₂C...", role: "탄소-질소 이중 결합, 요소 회로·핵산 구조의 기초", color: "text-indigo-300" };
  return null;
}

const SLOT_POSITIONS = [
  { top: "2px", left: "50%", transform: "translate(-50%, 0)" },
  { bottom: "2px", left: "50%", transform: "translate(-50%, 0)" },
  { left: "2px", top: "50%", transform: "translate(0, -50%)" },
  { right: "2px", top: "50%", transform: "translate(0, -50%)" },
];

const LINE_COORDS = [
  [96, 96, 96, 16],
  [96, 96, 96, 176],
  [96, 96, 16, 96],
  [96, 96, 176, 96],
];

export default function TetravalentCarbonBuilder() {
  const [slots, setSlots] = useState<(AtomType)[]>([null, null, null, null]);
  const [selected, setSelected] = useState<AtomType>("H");

  const filledCount = slots.filter(Boolean).length;
  const isFull = filledCount === 4;
  const result = isFull ? getMoleculeResult(slots) : null;

  const handleSlotClick = (i: Slot) => {
    const newSlots = [...slots];
    if (newSlots[i]) {
      newSlots[i] = null;
    } else {
      newSlots[i] = selected;
    }
    setSlots(newSlots);
  };

  const handleReset = () => setSlots([null, null, null, null]);

  return (
    <section id="builder" className="py-20 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            탄소의 <span className="text-emerald-400">네 개 팔</span> 직접 연결하기
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            탄소(C)에 원자를 골라 붙여보세요. 4가 결합성이 어떻게 생체분자를 만드는지 확인하세요.
          </p>
        </motion.div>

        {/* Atom selector */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {(["H", "C", "O", "N"] as AtomType[]).map((atom) => (
            atom && (
              <button
                key={atom}
                onClick={() => setSelected(atom)}
                aria-label={`${ATOM_LABELS[atom]} 원자 선택`}
                aria-pressed={selected === atom}
                className={`w-14 h-14 rounded-2xl border-2 font-bold text-lg transition-all duration-200 ${
                  ATOM_COLORS[atom]
                } ${selected === atom ? "ring-2 ring-white scale-110 shadow-lg" : "opacity-70 hover:opacity-100"}`}
              >
                {atom}
              </button>
            )
          ))}
        </div>
        <p className="text-center text-slate-500 text-sm mb-10">
          선택됨:{" "}
          <span className="text-white font-semibold">{selected ? `${selected} (${ATOM_LABELS[selected as NonNullable<AtomType>]})` : "없음"}</span>
          {" · "}
          <span className="text-emerald-400">{filledCount}/4 결합</span>
          {" · 빈 팔을 클릭해 붙이고, 붙은 원자는 다시 클릭해 제거"}
        </p>

        {/* Carbon atom visual */}
        <div className="flex justify-center mb-8">
          <div className="relative w-48 h-48">
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 192 192">
              {LINE_COORDS.map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke={slots[i] ? "#10b981" : "#334155"}
                  strokeWidth="3"
                  style={{ transition: "stroke 0.3s" }}
                />
              ))}
            </svg>
            {/* center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: isFull ? [1, 1.12, 1] : 1 }}
                transition={{ duration: 0.5, repeat: isFull ? 1 : 0 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/40 z-10"
              >
                <span className="text-white font-black text-3xl">C</span>
              </motion.div>
            </div>
            {/* slots */}
            {([0, 1, 2, 3] as Slot[]).map((i) => {
              const atom = slots[i];
              return (
                <button
                  key={i}
                  onClick={() => handleSlotClick(i)}
                  aria-label={atom ? `${atom} 원자 제거 (위치 ${i + 1})` : `위치 ${i + 1}에 ${selected} 원자 추가`}
                  className="absolute flex items-center justify-center z-20"
                  style={{ ...SLOT_POSITIONS[i] }}
                >
                  <AnimatePresence mode="wait">
                    {atom ? (
                      <motion.div
                        key={`filled-${atom}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className={`w-11 h-11 rounded-full border-2 flex items-center justify-center font-bold text-base ${ATOM_COLORS[atom]} shadow-md`}
                      >
                        {atom}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-11 h-11 rounded-full border-2 border-dashed border-slate-600 flex items-center justify-center text-slate-600 text-xl hover:border-emerald-500 hover:text-emerald-500 transition-colors"
                      >
                        +
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result */}
        <AnimatePresence>
          {isFull && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-slate-800/80 border border-emerald-500/30 rounded-2xl p-5 text-center mb-4"
            >
              {result ? (
                <>
                  <div className={`text-2xl font-bold mb-1 ${result.color}`}>{result.name}</div>
                  <div className="text-slate-400 font-mono text-sm mb-2">{result.formula}</div>
                  <div className="text-slate-300 text-sm">{result.role}</div>
                </>
              ) : (
                <div className="text-slate-300">흥미로운 조합! 탄소 4가 결합이 완성되었습니다.</div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="text-center">
          <button
            onClick={handleReset}
            aria-label="탄소 원자 초기화"
            className="text-slate-500 hover:text-slate-300 text-sm underline transition-colors"
          >
            초기화
          </button>
        </div>

        {/* quick examples */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { combo: ["H","H","H","H"] as AtomType[], label: "CH₄ 메테인", desc: "4개 H", color: "border-slate-500" },
            { combo: ["C","C","H","H"] as AtomType[], label: "탄소 사슬", desc: "C-C-C 지방산", color: "border-emerald-500" },
            { combo: ["N","H","O","H"] as AtomType[], label: "아미노산형", desc: "N+O 조합", color: "border-blue-500" },
            { combo: ["C","N","H","O"] as AtomType[], label: "핵산 전구체", desc: "C+N+H+O", color: "border-purple-500" },
          ].map((ex) => (
            <button
              key={ex.label}
              onClick={() => setSlots(ex.combo)}
              aria-label={`${ex.label} 예시 보기`}
              className={`bg-slate-800/60 border ${ex.color} rounded-xl p-3 text-center hover:bg-slate-700/60 transition-colors`}
            >
              <div className="text-white text-sm font-semibold">{ex.label}</div>
              <div className="text-slate-400 text-xs mt-0.5">{ex.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

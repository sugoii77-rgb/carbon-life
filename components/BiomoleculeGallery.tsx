"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { biomolecules } from "@/data/biomolecules";

function FattyAcidSVG({ highlight }: { highlight: boolean }) {
  return (
    <svg viewBox="0 0 300 80" className="w-full max-w-xs mx-auto">
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i}>
          <circle
            cx={20 + i * 28}
            cy={40}
            r={10}
            fill={highlight ? "#10b981" : "#1e293b"}
            stroke={highlight ? "#34d399" : "#475569"}
            strokeWidth="2"
          />
          <text x={20 + i * 28} y={44} textAnchor="middle" fontSize="9" fill="white">C</text>
          {i < 9 && (
            <line x1={30 + i * 28} y1={40} x2={38 + i * 28} y2={40}
              stroke={i === 3 || i === 6 ? "#f59e0b" : (highlight ? "#34d399" : "#475569")}
              strokeWidth={i === 3 || i === 6 ? 3 : 2}
            />
          )}
          {(i === 3 || i === 6) && (
            <line x1={27 + i * 28} y1={34} x2={35 + i * 28} y2={34}
              stroke="#f59e0b" strokeWidth="3"
            />
          )}
        </g>
      ))}
      <text x="8" y="68" fontSize="8" fill="#f59e0b">이중결합=오메가</text>
      <text x="170" y="68" fontSize="8" fill="#94a3b8">COOH</text>
    </svg>
  );
}

function CholesterolSVG({ highlight }: { highlight: boolean }) {
  const c = highlight ? "#f59e0b" : "#1e293b";
  const s = highlight ? "#fbbf24" : "#475569";
  return (
    <svg viewBox="0 0 300 120" className="w-full max-w-xs mx-auto">
      {/* 4-ring steroid skeleton */}
      {[
        [30, 80, 60, 40, 90, 80, 60, 100],
        [90, 80, 120, 40, 150, 80, 120, 100],
        [150, 80, 180, 40, 210, 80, 180, 100],
        [210, 80, 235, 55, 260, 80, 235, 100],
      ].map((pts, i) => (
        <polygon
          key={i}
          points={`${pts[0]},${pts[1]} ${pts[2]},${pts[3]} ${pts[4]},${pts[5]} ${pts[6]},${pts[7]}`}
          fill={c}
          stroke={s}
          strokeWidth="2"
        />
      ))}
      {/* OH group */}
      <circle cx={30} cy={80} r={8} fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.5" />
      <text x={30} y={83} textAnchor="middle" fontSize="7" fill="white">OH</text>
      <text x={150} y={115} textAnchor="middle" fontSize="9" fill={highlight ? "#fbbf24" : "#64748b"}>
        스테로이드 4고리 골격
      </text>
    </svg>
  );
}

function BenzeneSVG({ highlight }: { highlight: boolean }) {
  const cx = 150, cy = 55, r = 40;
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (i * 60 - 30) * (Math.PI / 180);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  return (
    <svg viewBox="0 0 300 100" className="w-full max-w-xs mx-auto">
      <polygon
        points={pts.map((p) => p.join(",")).join(" ")}
        fill={highlight ? "#7c3aed20" : "#1e293b"}
        stroke={highlight ? "#a78bfa" : "#475569"}
        strokeWidth="2.5"
      />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={9}
          fill={highlight ? "#7c3aed" : "#1e293b"}
          stroke={highlight ? "#c4b5fd" : "#475569"}
          strokeWidth="1.5"
        />
      ))}
      {pts.map((p, i) => (
        <text key={i} x={p[0]} y={p[1] + 3} textAnchor="middle" fontSize="8" fill="white">C</text>
      ))}
      <circle cx={cx} cy={cy} r={20} fill="none" stroke={highlight ? "#a78bfa" : "#334155"}
        strokeWidth="1.5" strokeDasharray="4 3" />
      <text x={cx} y={90} textAnchor="middle" fontSize="9" fill={highlight ? "#c4b5fd" : "#64748b"}>
        공명 구조 · 안정성 ↑
      </text>
    </svg>
  );
}

function AminoAcidSVG({ highlight }: { highlight: boolean }) {
  const color = highlight ? "#06b6d4" : "#1e293b";
  const stroke = highlight ? "#67e8f9" : "#475569";
  return (
    <svg viewBox="0 0 300 120" className="w-full max-w-xs mx-auto">
      <circle cx={150} cy={55} r={18} fill={color} stroke={stroke} strokeWidth="2.5" />
      <text x={150} y={59} textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">α-C</text>
      {/* 4 bonds */}
      {[
        [150, 37, "NH₂", "#3b82f6", 150, 15],
        [150, 73, "COOH", "#ef4444", 150, 95],
        [132, 55, "H", "#94a3b8", 110, 55],
        [168, 55, "R", "#10b981", 200, 55],
      ].map(([x1, y1, label, color2, x2, y2], i) => (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={highlight ? stroke : "#475569"} strokeWidth="2" />
          <text x={x2} y={(y2 as number) + 4} textAnchor="middle" fontSize="9"
            fill={highlight ? (color2 as string) : "#64748b"} fontWeight="bold">
            {label}
          </text>
        </g>
      ))}
      <text x={150} y={112} textAnchor="middle" fontSize="9" fill={highlight ? "#67e8f9" : "#64748b"}>
        4가 결합이 아미노산 구조 자체!
      </text>
    </svg>
  );
}

function ProteinSVG({ highlight }: { highlight: boolean }) {
  const points = [
    [30, 60], [60, 35], [90, 55], [120, 30], [150, 50], [180, 30], [210, 55], [240, 35], [270, 55],
  ];
  return (
    <svg viewBox="0 0 300 90" className="w-full max-w-xs mx-auto">
      <polyline
        points={points.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke={highlight ? "#ec4899" : "#475569"}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={9}
          fill={highlight ? "#9d174d" : "#1e293b"}
          stroke={highlight ? "#f472b6" : "#475569"}
          strokeWidth="2"
        />
      ))}
      {points.map((p, i) => (
        <text key={i} x={p[0]} y={p[1] + 3} textAnchor="middle" fontSize="7" fill="white">aa</text>
      ))}
      <text x={150} y={82} textAnchor="middle" fontSize="9" fill={highlight ? "#f9a8d4" : "#64748b"}>
        펩타이드 결합 → 폴리펩타이드 → 단백질
      </text>
    </svg>
  );
}

const SVG_MAP: Record<string, (h: boolean) => React.ReactElement> = {
  "fatty-acid": (h) => <FattyAcidSVG highlight={h} />,
  "cholesterol": (h) => <CholesterolSVG highlight={h} />,
  "benzene": (h) => <BenzeneSVG highlight={h} />,
  "amino-acid": (h) => <AminoAcidSVG highlight={h} />,
  "protein": (h) => <ProteinSVG highlight={h} />,
};

export default function BiomoleculeGallery() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = biomolecules.find((b) => b.id === activeId);

  return (
    <section id="gallery" className="py-20 px-4 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            탄소 골격이 만드는 <span className="text-emerald-400">생체분자</span>
          </h2>
          <p className="text-slate-400">카드를 클릭하면 탄소 골격이 하이라이트됩니다</p>
        </motion.div>

        {/* Gallery cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {biomolecules.map((mol, idx) => (
            <motion.button
              key={mol.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => setActiveId(activeId === mol.id ? null : mol.id)}
              aria-label={`${mol.title} 상세 보기`}
              aria-pressed={activeId === mol.id}
              className={`text-left p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                activeId === mol.id
                  ? "border-opacity-80 shadow-lg scale-[1.02]"
                  : "border-slate-700 hover:border-slate-500 bg-slate-800/60"
              }`}
              style={
                activeId === mol.id
                  ? { borderColor: mol.color, backgroundColor: `${mol.color}15` }
                  : {}
              }
            >
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-3 h-3 rounded-full mt-1 shrink-0"
                  style={{ backgroundColor: mol.color }}
                  aria-hidden="true"
                />
                <div>
                  <div className="text-white font-semibold text-sm leading-tight">{mol.title}</div>
                  <div className="text-slate-400 text-xs mt-0.5">{mol.category}</div>
                </div>
              </div>
              <div className="min-h-[80px]">
                {SVG_MAP[mol.svgPath]?.(activeId === mol.id)}
              </div>
              {activeId === mol.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 flex flex-wrap gap-1"
                >
                  {mol.carbonBonds.map((b) => (
                    <span
                      key={b}
                      className="text-xs px-2 py-0.5 rounded-full font-mono"
                      style={{ backgroundColor: `${mol.color}25`, color: mol.color }}
                    >
                      {b}
                    </span>
                  ))}
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Detail panel */}
        <AnimatePresence>
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-2xl border p-6"
              style={{ borderColor: `${active.color}40`, backgroundColor: `${active.color}08` }}
            >
              <h3 className="text-xl font-bold text-white mb-1">{active.title}</h3>
              <div className="text-sm mb-3" style={{ color: active.color }}>{active.subtitle}</div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">{active.description}</p>
              <div
                className="text-xs rounded-xl p-3 border"
                style={{ borderColor: `${active.color}30`, backgroundColor: `${active.color}10`, color: active.color }}
              >
                ℹ️ {active.details}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

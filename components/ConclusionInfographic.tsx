"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const COPY_TEXT =
  "탄소는 네 개의 결합팔로 생명의 레고를 만들고, 산소와 만나면 CO₂라는 버리기 쉬운 기체 폐기물을 만든다.";

const carbonAdvantages = [
  {
    num: "01",
    title: "4개의 결합팔",
    sub: "4가 결합성 (Tetravalency)",
    desc: "다양한 3D 구조 형성 가능",
    color: "#10b981",
  },
  {
    num: "02",
    title: "C-C 결합",
    sub: "탄소-탄소 공유결합",
    desc: "긴 사슬, 가지, 고리 구조",
    color: "#06b6d4",
  },
  {
    num: "03",
    title: "C/H/O/N/P/S 조합",
    sub: "다양한 원소와의 결합",
    desc: "지방·단백질·당·핵산 합성",
    color: "#8b5cf6",
  },
  {
    num: "04",
    title: "산화 폐기물 CO₂",
    sub: "기체 폐기물",
    desc: "호흡으로 쉽게 배출 가능",
    color: "#ec4899",
  },
];

const siliconLimits = [
  { text: "산소와 너무 강하게 결합", icon: "⚡" },
  { text: "SiO₂ 고체 폐기물 생성", icon: "🪨" },
  { text: "물·산소 환경에서 유연한 생화학 어려움", icon: "❌" },
  { text: "실리카/규산염 네트워크로 굳어지는 경향", icon: "🏜️" },
];

export default function ConclusionInfographic() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COPY_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback for older browsers
      const el = document.createElement("textarea");
      el.value = COPY_TEXT;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="conclusion" className="py-20 px-4 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            한눈에 보는 <span className="text-emerald-400">결론</span>
          </h2>
          <p className="text-slate-400 text-base">왜 지구 생명은 탄소를 선택할 수밖에 없었나</p>
        </motion.div>

        {/* Carbon advantages */}
        <div className="mb-10">
          <h3 className="text-emerald-400 font-bold text-lg mb-5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />
            탄소가 유리한 이유 4가지
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {carbonAdvantages.map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-800/60 rounded-2xl p-5 border border-slate-700/60 hover:border-opacity-60 transition-all"
                style={{ borderColor: `${item.color}30` }}
              >
                <div className="text-4xl font-black mb-3 opacity-30" style={{ color: item.color }}>
                  {item.num}
                </div>
                <div className="font-bold text-white text-base mb-1">{item.title}</div>
                <div className="text-xs mb-2 font-mono" style={{ color: item.color }}>{item.sub}</div>
                <div className="text-slate-400 text-sm">→ {item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Silicon limits */}
        <div className="mb-14">
          <h3 className="text-amber-400 font-bold text-lg mb-5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" aria-hidden="true" />
            규소의 한계 (지구 산소 환경 기준)
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {siliconLimits.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 bg-amber-950/20 border border-amber-900/30 rounded-xl p-4"
              >
                <span className="text-2xl shrink-0" aria-hidden="true">{item.icon}</span>
                <span className="text-slate-300 text-sm">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Final summary card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-emerald-950/60 via-slate-900 to-cyan-950/60 border border-emerald-500/30 rounded-3xl p-8 text-center mb-8"
        >
          <div className="text-5xl mb-5">🌍</div>
          <blockquote className="text-xl md:text-2xl font-semibold text-white leading-relaxed mb-4">
            "탄소는 네 개의 팔로 생명을 조립하고, 산소와 만나면{" "}
            <span className="text-cyan-400">숨으로 버릴 수 있는 CO₂</span>를 만든다."
          </blockquote>
          <p className="text-slate-400 text-base leading-relaxed max-w-2xl mx-auto">
            그래서 지구의 생명은 탄소를{" "}
            <span className="text-emerald-400 font-semibold">선택한 것이 아니라</span>, 지구 환경에서 탄소가{" "}
            <span className="text-cyan-400 font-semibold">압도적으로 유리했던 것이다.</span>
          </p>
        </motion.div>

        {/* Copy button */}
        <div className="text-center">
          <p className="text-slate-500 text-sm mb-3">오늘의 한 문장</p>
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl px-5 py-4 max-w-2xl mx-auto mb-4">
            <p className="text-slate-200 text-sm leading-relaxed">{COPY_TEXT}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleCopy}
            aria-label="오늘의 한 문장 클립보드에 복사"
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
              copied
                ? "bg-emerald-600 text-white"
                : "bg-slate-700 hover:bg-slate-600 text-slate-200"
            }`}
          >
            {copied ? "✓ 복사됨!" : "📋 한 문장 복사하기"}
          </motion.button>
        </div>
      </div>
    </section>
  );
}

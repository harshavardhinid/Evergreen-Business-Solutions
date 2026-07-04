import React from "react";

const C = { navy: "#0A1628" };

export default function DashboardIllustration() {
  return (
    <svg viewBox="0 0 560 380" style={{ width: "100%", height: "auto", filter: "drop-shadow(0 20px 60px rgba(27,94,247,.15))" }}>
      <rect x="10" y="10" width="540" height="360" rx="20" fill="white" stroke="#E2EBF8" strokeWidth="1" />
      <rect x="10" y="10" width="540" height="52" rx="20" fill="#F8FAFF" />
      <rect x="10" y="42" width="540" height="20" fill="#F8FAFF" />
      <circle cx="38" cy="36" r="8" fill="#FF6B6B" />
      <circle cx="62" cy="36" r="8" fill="#FFD93D" />
      <circle cx="86" cy="36" r="8" fill="#6BCB77" />
      <rect x="210" y="28" width="140" height="16" rx="8" fill="#E2EBF8" />
      <rect x="460" y="24" width="70" height="24" rx="12" fill="url(#btnGrad)" />
      <text x="495" y="40" textAnchor="middle" fill="white" fontSize="10" fontFamily="DM Sans" fontWeight="600">+ New</text>

      <rect x="10" y="62" width="130" height="308" fill="#F4F7FF" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="22" y={88 + i * 44} width="106" height="32" rx="8" fill={i === 0 ? "url(#btnGrad)" : "transparent"} />
          <rect x="34" y={98 + i * 44} width="16" height="12" rx="3" fill={i === 0 ? "rgba(255,255,255,.8)" : "#CBD5E1"} />
          <rect x="56" y={100 + i * 44} width="58" height="8" rx="4" fill={i === 0 ? "rgba(255,255,255,.8)" : "#CBD5E1"} />
        </g>
      ))}

      {[
        { x: 152, label: "Revenue", val: "$2.4M", color: "#1B5EF7" },
        { x: 260, label: "Users", val: "18.5K", color: "#7C3AFF" },
        { x: 368, label: "Growth", val: "+34%", color: "#06C8E8" },
        { x: 476, label: "NPS", val: "92", color: "#6BCB77" },
      ].map(({ x, label, val, color }, i) => (
        <g key={i}>
          <rect x={x} y="72" width="98" height="64" rx="12" fill="white" stroke="#E2EBF8" strokeWidth="1" />
          <text x={x + 12} y="94" fill="#94A3B8" fontSize="9" fontFamily="DM Sans">{label}</text>
          <text x={x + 12} y="118" fill={color} fontSize="18" fontFamily="Sora" fontWeight="700">{val}</text>
        </g>
      ))}

      <rect x="152" y="148" width="258" height="150" rx="14" fill="white" stroke="#E2EBF8" strokeWidth="1" />
      <text x="170" y="170" fill={C.navy} fontSize="11" fontFamily="Sora" fontWeight="600">Revenue Overview</text>
      {[60, 90, 55, 110, 75, 95, 125, 85, 100, 70].map((h, i) => (
        <rect key={i} x={170 + i * 22} y={288 - h} width="14" height={h} rx="4" fill={i === 7 ? "url(#btnGrad)" : "#E2EBF8"} opacity={i === 7 ? 1 : 0.8} />
      ))}

      <rect x="422" y="148" width="118" height="220" rx="14" fill="white" stroke="#E2EBF8" strokeWidth="1" />
      <text x="436" y="170" fill={C.navy} fontSize="10" fontFamily="Sora" fontWeight="600">Pipeline</text>
      {[
        { label: "Qualified", val: 68, color: "#1B5EF7" },
        { label: "Proposal", val: 45, color: "#7C3AFF" },
        { label: "Closed", val: 82, color: "#6BCB77" },
        { label: "Lost", val: 23, color: "#FF6B6B" },
      ].map(({ label, val, color }, i) => (
        <g key={i}>
          <text x="436" y={200 + i * 40} fill="#64748B" fontSize="9" fontFamily="DM Sans">{label}</text>
          <rect x="436" y={207 + i * 40} width="84" height="6" rx="3" fill="#F1F5F9" />
          <rect x="436" y={207 + i * 40} width={84 * val / 100} height="6" rx="3" fill={color} />
          <text x="526" y={214 + i * 40} fill={color} fontSize="9" fontFamily="DM Sans" fontWeight="600">{val}%</text>
        </g>
      ))}

      <rect x="152" y="310" width="258" height="50" rx="10" fill="#F8FAFF" stroke="#E2EBF8" strokeWidth="1" />
      {["Project Alpha", "ERP Deploy", "AI Suite", "Web Platform"].map((txt, i) => (
        <text key={i} x={165 + i * 62} y="342" fill="#94A3B8" fontSize="8" fontFamily="DM Sans">{txt}</text>
      ))}

      <defs>
        <linearGradient id="btnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1B5EF7" />
          <stop offset="100%" stopColor="#7C3AFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}
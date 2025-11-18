"use client";

import { Crown } from "lucide-react";

interface PremiumBadgeProps {
  onClick?: () => void;
}

export default function PremiumBadge({ onClick }: PremiumBadgeProps) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm hover:shadow-lg transform hover:scale-105 transition-all"
    >
      <Crown className="w-4 h-4" />
      <span>Seja Premium</span>
    </button>
  );
}

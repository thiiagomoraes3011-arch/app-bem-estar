"use client";

import { X, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";

interface AdBannerProps {
  position?: "top" | "bottom" | "inline";
}

export default function AdBanner({ position = "inline" }: AdBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [selectedAd, setSelectedAd] = useState(0);

  const ads = [
    {
      title: "Curso Online: Vença a Ansiedade",
      description: "Aprenda técnicas comprovadas para controlar a ansiedade",
      cta: "Saiba Mais",
      color: "from-blue-400 to-cyan-400",
    },
    {
      title: "E-book Gratuito: 30 Dias Sem Vícios",
      description: "Guia completo para transformar sua vida em 1 mês",
      cta: "Baixar Grátis",
      color: "from-green-400 to-emerald-400",
    },
    {
      title: "App de Meditação Premium",
      description: "Milhares de meditações guiadas para seu bem-estar",
      cta: "Experimentar",
      color: "from-purple-400 to-pink-400",
    },
  ];

  // Seleciona anúncio aleatório apenas no cliente após hidratação
  useEffect(() => {
    setSelectedAd(Math.floor(Math.random() * ads.length));
  }, []);

  if (!isVisible) return null;

  const currentAd = ads[selectedAd];

  return (
    <div
      className={`relative bg-gradient-to-r ${currentAd.color} rounded-xl p-4 shadow-md ${
        position === "top" ? "mb-4" : position === "bottom" ? "mt-4" : "my-4"
      }`}
    >
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-2 right-2 p-1 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
      >
        <X className="w-4 h-4 text-white" />
      </button>

      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full font-medium">
              Patrocinado
            </span>
          </div>
          <h4 className="text-white font-bold text-sm sm:text-base mb-1">
            {currentAd.title}
          </h4>
          <p className="text-white/90 text-xs sm:text-sm">
            {currentAd.description}
          </p>
        </div>
        <button className="flex-shrink-0 bg-white text-gray-800 px-4 py-2 rounded-lg font-semibold text-sm hover:shadow-lg transition-all flex items-center gap-2">
          <span>{currentAd.cta}</span>
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

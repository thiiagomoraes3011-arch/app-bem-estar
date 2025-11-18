"use client";

import { X, Crown, Check, Sparkles, Zap, Shield, Heart } from "lucide-react";

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export default function PremiumModal({ isOpen, onClose, onUpgrade }: PremiumModalProps) {
  if (!isOpen) return null;

  const premiumFeatures = [
    { icon: Sparkles, text: "Sem anúncios - experiência limpa e focada" },
    { icon: Crown, text: "Meditações exclusivas e avançadas" },
    { icon: Zap, text: "Dicas personalizadas com IA" },
    { icon: Heart, text: "Acesso prioritário ao assistente" },
    { icon: Shield, text: "Backup automático na nuvem" },
    { icon: Check, text: "Relatórios detalhados de progresso" },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-600 p-8 rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          
          <div className="text-center text-white">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-4 animate-bounce">
              <Crown className="w-10 h-10" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">
              Seja Premium! 👑
            </h2>
            <p className="text-lg text-white/90">
              Desbloqueie todo o potencial do seu bem-estar
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Pricing */}
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 mb-6 border-2 border-blue-200">
            <div className="text-center mb-4">
              <p className="text-gray-600 text-sm mb-2">Por apenas</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-5xl font-bold text-gray-800">R$ 19,90</span>
                <span className="text-gray-600">/mês</span>
              </div>
              <p className="text-green-600 font-semibold mt-2">
                🎉 Primeira semana GRÁTIS!
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3 mb-6">
            <h3 className="font-bold text-gray-800 text-lg mb-4">
              O que você ganha:
            </h3>
            {premiumFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium pt-2">{feature.text}</p>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <button
              onClick={onUpgrade}
              className="w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-2 text-lg"
            >
              <Crown className="w-6 h-6" />
              <span>Começar Teste Grátis</span>
            </button>
            
            <button
              onClick={onClose}
              className="w-full bg-gray-100 text-gray-700 font-medium py-3 px-6 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Continuar com Plano Gratuito
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Pagamento Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Cancele Quando Quiser</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Target, Calendar, Award, Lightbulb, ArrowRight, Crown, Lock } from "lucide-react";
import AdBanner from "./AdBanner";

interface ProgressEntry {
  date: string;
  mood: number;
  reflection: string;
  goals: string[];
}

interface DashboardProps {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export default function Dashboard({ isPremium, onUpgradeClick }: DashboardProps) {
  const [streak, setStreak] = useState(0);
  const [totalEntries, setTotalEntries] = useState(0);
  const [recentMood, setRecentMood] = useState(0);

  useEffect(() => {
    const entries: ProgressEntry[] = JSON.parse(
      localStorage.getItem("progressEntries") || "[]"
    );
    
    setTotalEntries(entries.length);
    
    if (entries.length > 0) {
      const sortedEntries = entries.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setRecentMood(sortedEntries[0].mood);
      
      // Calculate streak
      let currentStreak = 0;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      for (let i = 0; i < sortedEntries.length; i++) {
        const entryDate = new Date(sortedEntries[i].date);
        entryDate.setHours(0, 0, 0, 0);
        const expectedDate = new Date(today);
        expectedDate.setDate(today.getDate() - i);
        
        if (entryDate.getTime() === expectedDate.getTime()) {
          currentStreak++;
        } else {
          break;
        }
      }
      setStreak(currentStreak);
    }
  }, []);

  const stats = [
    {
      icon: TrendingUp,
      label: "Sequência Atual",
      value: `${streak} ${streak === 1 ? "dia" : "dias"}`,
      color: "from-blue-400 to-cyan-400",
    },
    {
      icon: Calendar,
      label: "Total de Registros",
      value: totalEntries,
      color: "from-green-400 to-emerald-400",
    },
    {
      icon: Target,
      label: "Humor Recente",
      value: recentMood > 0 ? `${recentMood}/10` : "Sem dados",
      color: "from-purple-400 to-pink-400",
    },
    {
      icon: Award,
      label: "Conquista",
      value: totalEntries >= 7 ? "🏆 Dedicado" : "🌱 Iniciante",
      color: "from-orange-400 to-red-400",
    },
  ];

  const quickTips = [
    {
      emoji: "💪",
      title: "Identifique seus gatilhos",
      description: "Reconheça situações que desencadeiam o desejo e crie estratégias para evitá-los."
    },
    {
      emoji: "🔄",
      title: "Substitua o hábito",
      description: "Quando sentir vontade, faça uma atividade saudável como caminhar ou meditar."
    },
    {
      emoji: "🤝",
      title: "Busque apoio",
      description: "Compartilhe sua jornada com pessoas de confiança ou grupos de apoio."
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-blue-400 to-green-400 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          Bem-vindo ao seu espaço de bem-estar
        </h2>
        <p className="text-blue-50 text-sm sm:text-base">
          Aqui você encontra ferramentas para acompanhar seu progresso, conversar com
          nosso assistente, conectar-se com a comunidade e praticar meditação.
        </p>
      </div>

      {/* Ad Banner for Free Users */}
      {!isPremium && <AdBanner position="top" />}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div
                className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mb-4`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Premium Upsell Card */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-600 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
          
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Crown className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Seja Premium!</h3>
                  <p className="text-white/90 text-sm">Desbloqueie recursos exclusivos</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2 text-white">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">✓</span>
                </div>
                <span className="text-sm font-medium">Sem anúncios</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">✓</span>
                </div>
                <span className="text-sm font-medium">Meditações exclusivas</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">✓</span>
                </div>
                <span className="text-sm font-medium">Dicas personalizadas com IA</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">✓</span>
                </div>
                <span className="text-sm font-medium">Relatórios detalhados</span>
              </div>
            </div>

            <button
              onClick={onUpgradeClick}
              className="w-full sm:w-auto bg-white text-orange-600 font-bold px-8 py-3 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <Crown className="w-5 h-5" />
              <span>Começar Teste Grátis - R$ 19,90/mês</span>
            </button>
          </div>
        </div>
      )}

      {/* Quick Tips Section */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Dicas Rápidas para Hoje
            </h3>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {quickTips.map((tip, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm rounded-xl p-4 hover:bg-white transition-colors">
              <div className="text-3xl mb-2">{tip.emoji}</div>
              <h4 className="font-bold text-gray-800 mb-1">{tip.title}</h4>
              <p className="text-sm text-gray-600">{tip.description}</p>
            </div>
          ))}
        </div>

        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            const event = new CustomEvent('navigateToTips');
            window.dispatchEvent(event);
          }}
          className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-6 py-3 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all"
        >
          <span>Ver todas as dicas e vídeos inspiradores</span>
          <ArrowRight className="w-5 h-5" />
        </a>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-100 hover:border-blue-300 transition-colors cursor-pointer">
            <h4 className="font-semibold text-gray-800 mb-2">
              📝 Registrar Progresso
            </h4>
            <p className="text-sm text-gray-600">
              Anote como você está se sentindo hoje
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border-2 border-green-100 hover:border-green-300 transition-colors cursor-pointer">
            <h4 className="font-semibold text-gray-800 mb-2">
              💬 Conversar com Assistente
            </h4>
            <p className="text-sm text-gray-600">
              Tire dúvidas e receba apoio personalizado
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-100 hover:border-purple-300 transition-colors cursor-pointer">
            <h4 className="font-semibold text-gray-800 mb-2">
              🧘 Meditar Agora
            </h4>
            <p className="text-sm text-gray-600">
              Pratique exercícios de respiração guiada
            </p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-100 hover:border-orange-300 transition-colors cursor-pointer">
            <h4 className="font-semibold text-gray-800 mb-2">
              👥 Explorar Comunidade
            </h4>
            <p className="text-sm text-gray-600">
              Conecte-se com pessoas em jornadas similares
            </p>
          </div>
        </div>
      </div>

      {/* Ad Banner for Free Users */}
      {!isPremium && <AdBanner position="bottom" />}

      {/* Motivational Quote */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 border-2 border-purple-200">
        <p className="text-lg text-gray-700 italic text-center">
          "A jornada de mil milhas começa com um único passo."
        </p>
        <p className="text-sm text-gray-500 text-center mt-2">- Lao Tzu</p>
      </div>
    </div>
  );
}

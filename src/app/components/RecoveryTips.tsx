"use client";

import { useState } from "react";
import { Lightbulb, Heart, Brain, Users, Sparkles, ChevronRight, Play, Crown, Lock } from "lucide-react";
import AdBanner from "./AdBanner";

interface Tip {
  id: number;
  title: string;
  description: string;
  category: "mental" | "physical" | "social" | "spiritual";
  icon: string;
  isPremium?: boolean;
}

interface Video {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
  duration: string;
  url: string;
  description: string;
}

interface RecoveryTipsProps {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export default function RecoveryTips({ isPremium, onUpgradeClick }: RecoveryTipsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const tips: Tip[] = [
    {
      id: 1,
      title: "Identifique seus gatilhos",
      description: "Reconheça situações, pessoas ou emoções que desencadeiam o desejo. Anote em um diário e crie estratégias para evitá-los ou enfrentá-los de forma saudável.",
      category: "mental",
      icon: "🧠",
      isPremium: false,
    },
    {
      id: 2,
      title: "Substitua o hábito",
      description: "Quando sentir vontade, substitua por uma atividade saudável: caminhar, beber água, fazer exercícios de respiração ou ligar para alguém de confiança.",
      category: "physical",
      icon: "🔄",
      isPremium: false,
    },
    {
      id: 3,
      title: "Pratique mindfulness",
      description: "A meditação e atenção plena ajudam a controlar impulsos e ansiedade. Dedique 10 minutos por dia para se conectar com o momento presente.",
      category: "spiritual",
      icon: "🧘",
      isPremium: false,
    },
    {
      id: 4,
      title: "Busque apoio profissional",
      description: "Terapeutas e grupos de apoio são fundamentais. Não tenha vergonha de pedir ajuda - é um sinal de força, não fraqueza.",
      category: "social",
      icon: "💼",
      isPremium: false,
    },
    {
      id: 5,
      title: "Cuide do seu corpo",
      description: "Exercícios físicos liberam endorfina e reduzem ansiedade. Comece com 20 minutos de caminhada diária e aumente gradualmente.",
      category: "physical",
      icon: "💪",
      isPremium: false,
    },
    {
      id: 6,
      title: "Estabeleça metas pequenas",
      description: "Não pense em 'nunca mais'. Foque em 'hoje não vou usar'. Celebre cada dia como uma vitória e construa sua sequência.",
      category: "mental",
      icon: "🎯",
      isPremium: false,
    },
    {
      id: 7,
      title: "Conecte-se com outras pessoas",
      description: "Compartilhe sua jornada com amigos, família ou grupos de apoio. O isolamento fortalece o vício, a conexão fortalece você.",
      category: "social",
      icon: "🤝",
      isPremium: false,
    },
    {
      id: 8,
      title: "Desenvolva uma rotina saudável",
      description: "Horários regulares para dormir, comer e se exercitar criam estrutura e reduzem momentos de vulnerabilidade.",
      category: "physical",
      icon: "⏰",
      isPremium: false,
    },
    {
      id: 9,
      title: "Pratique gratidão",
      description: "Anote 3 coisas pelas quais você é grato todos os dias. Isso muda o foco do que falta para o que você já conquistou.",
      category: "spiritual",
      icon: "🙏",
      isPremium: false,
    },
    {
      id: 10,
      title: "Aprenda com as recaídas",
      description: "Se acontecer uma recaída, não desista. Analise o que aconteceu, aprenda com o erro e recomece. Cada tentativa te deixa mais forte.",
      category: "mental",
      icon: "📚",
      isPremium: false,
    },
    {
      id: 11,
      title: "Técnica de Ancoragem Emocional Premium",
      description: "Método avançado de PNL para criar âncoras positivas que substituem automaticamente gatilhos negativos. Inclui exercícios práticos e acompanhamento.",
      category: "mental",
      icon: "⚓",
      isPremium: true,
    },
    {
      id: 12,
      title: "Protocolo de Desintoxicação Nutricional Premium",
      description: "Plano alimentar personalizado com suplementação específica para acelerar a recuperação física e reduzir sintomas de abstinência.",
      category: "physical",
      icon: "🥗",
      isPremium: true,
    },
  ];

  const videos: Video[] = [
    {
      id: 1,
      title: "Como Superei o Vício em Álcool - História Real",
      author: "João Silva",
      thumbnail: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=250&fit=crop",
      duration: "12:45",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "João compartilha sua jornada de 5 anos de sobriedade e as estratégias que o ajudaram a vencer o alcoolismo.",
    },
    {
      id: 2,
      title: "Vencendo a Dependência Química - Depoimento Emocionante",
      author: "Maria Santos",
      thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=250&fit=crop",
      duration: "18:30",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "Maria conta como superou 10 anos de dependência química e reconstruiu sua vida com apoio profissional.",
    },
    {
      id: 3,
      title: "Livre do Cigarro Depois de 20 Anos",
      author: "Carlos Mendes",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
      duration: "15:20",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "Carlos revela o método que usou para parar de fumar após duas décadas de vício e os benefícios que sentiu.",
    },
    {
      id: 4,
      title: "Superando o Vício em Jogos - Minha Transformação",
      author: "Pedro Costa",
      thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop",
      duration: "14:15",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "Pedro fala sobre como o vício em jogos de azar destruiu suas finanças e como ele conseguiu se recuperar.",
    },
    {
      id: 5,
      title: "Da Dependência à Liberdade - História de Esperança",
      author: "Ana Paula",
      thumbnail: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=250&fit=crop",
      duration: "20:10",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "Ana Paula compartilha sua inspiradora jornada de recuperação e como encontrou propósito após o vício.",
    },
    {
      id: 6,
      title: "Vencendo a Ansiedade e o Vício em Remédios",
      author: "Roberto Lima",
      thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=250&fit=crop",
      duration: "16:40",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "Roberto explica como superou a dependência de ansiolíticos e encontrou alternativas naturais para controlar a ansiedade.",
    },
  ];

  const categories = [
    { id: "all", label: "Todas", icon: Sparkles, color: "from-purple-400 to-pink-400" },
    { id: "mental", label: "Mental", icon: Brain, color: "from-blue-400 to-cyan-400" },
    { id: "physical", label: "Físico", icon: Heart, color: "from-green-400 to-emerald-400" },
    { id: "social", label: "Social", icon: Users, color: "from-orange-400 to-red-400" },
    { id: "spiritual", label: "Espiritual", icon: Lightbulb, color: "from-yellow-400 to-orange-400" },
  ];

  const filteredTips = activeCategory === "all" 
    ? tips 
    : tips.filter(tip => tip.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Lightbulb className="w-7 h-7" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Dicas para Superar Vícios
          </h2>
        </div>
        <p className="text-white/90 text-sm sm:text-base">
          Estratégias comprovadas e histórias inspiradoras de pessoas que venceram! 💪✨
        </p>
      </div>

      {/* Ad Banner for Free Users */}
      {!isPremium && <AdBanner position="top" />}

      {/* Premium Upsell */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">
                Desbloqueie Dicas Avançadas com IA! 🧠
              </h3>
              <p className="text-white/90 text-sm mb-3">
                Acesse técnicas premium personalizadas, protocolos avançados e suporte com inteligência artificial.
              </p>
              <button
                onClick={onUpgradeClick}
                className="bg-white text-orange-600 font-bold px-6 py-2 rounded-lg hover:shadow-xl transition-all"
              >
                Seja Premium
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                activeCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm">{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tips Grid */}
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">💡</span>
          Dicas Práticas ({filteredTips.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTips.map((tip) => {
            const isLocked = tip.isPremium && !isPremium;
            return (
              <div
                key={tip.id}
                onClick={() => isLocked && onUpgradeClick()}
                className={`bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all transform hover:scale-[1.02] border-2 border-transparent hover:border-blue-200 relative ${
                  isLocked ? "cursor-pointer opacity-75" : ""
                }`}
              >
                {isLocked && (
                  <div className="absolute top-3 right-3 bg-yellow-400 text-white p-2 rounded-full">
                    <Lock className="w-4 h-4" />
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <div className="text-4xl flex-shrink-0">{tip.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 mb-2 text-lg flex items-center gap-2">
                      {tip.title}
                      {tip.isPremium && (
                        <Crown className="w-4 h-4 text-yellow-500" />
                      )}
                    </h4>
                    <p className={`text-gray-600 text-sm leading-relaxed ${isLocked ? "blur-sm" : ""}`}>
                      {tip.description}
                    </p>
                    <div className="mt-3">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        tip.category === "mental" ? "bg-blue-100 text-blue-700" :
                        tip.category === "physical" ? "bg-green-100 text-green-700" :
                        tip.category === "social" ? "bg-orange-100 text-orange-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {tip.category === "mental" && "Mental"}
                        {tip.category === "physical" && "Físico"}
                        {tip.category === "social" && "Social"}
                        {tip.category === "spiritual" && "Espiritual"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Videos Section */}
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">🎬</span>
          Histórias Reais de Superação
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {videos.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all transform hover:scale-[1.03]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>

              <div className="p-4">
                <h4 className="font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {video.title}
                </h4>
                <p className="text-sm text-gray-500 mb-2">
                  Por {video.author}
                </p>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {video.description}
                </p>
                <div className="mt-3 flex items-center gap-2 text-blue-600 font-semibold text-sm">
                  <span>Assistir agora</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Motivational Card */}
      <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">🌟</span>
          <h3 className="text-xl sm:text-2xl font-bold">
            Você é mais forte do que imagina!
          </h3>
        </div>
        <p className="text-white/90 leading-relaxed">
          Cada dia sem o vício é uma vitória. Cada momento de resistência te torna mais forte. 
          Não importa quantas vezes você tropeçou - o que importa é que você está aqui, tentando. 
          E isso já é incrível! Continue firme, você não está sozinho nessa jornada. 💪✨
        </p>
      </div>
    </div>
  );
}

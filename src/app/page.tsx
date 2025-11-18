"use client";

import { useState, useEffect } from "react";
import { Heart, MessageCircle, Users, Wind, TrendingUp, Menu, X, Sparkles, ArrowRight, Lightbulb, Crown } from "lucide-react";
import DailyProgress from "./components/DailyProgress";
import ChatBot from "./components/ChatBot";
import Community from "./components/Community";
import Meditation from "./components/Meditation";
import Dashboard from "./components/Dashboard";
import RecoveryTips from "./components/RecoveryTips";
import PremiumModal from "./components/PremiumModal";
import PremiumBadge from "./components/PremiumBadge";
import { isPremiumUser, setPremiumStatus } from "@/lib/premium";

type TabType = "dashboard" | "progress" | "chat" | "community" | "meditation" | "tips";

interface QuizAnswer {
  question: string;
  answer: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([]);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    const quizCompleted = localStorage.getItem("quizCompleted");
    setIsPremium(isPremiumUser());
    
    if (!storedName || !quizCompleted) {
      setShowQuiz(true);
    } else {
      setUserName(storedName);
    }
  }, []);

  const handleUpgradeToPremium = () => {
    setPremiumStatus(true);
    setIsPremium(true);
    setShowPremiumModal(false);
    // Aqui você integraria com sistema de pagamento real (Stripe, PagSeguro, etc)
    alert("🎉 Bem-vindo ao Premium! Aproveite todos os recursos exclusivos!");
  };

  const quizQuestions = [
    {
      question: "Oi! Seja muito bem-vindo(a)! 🌟 Qual é o seu nome?",
      type: "text",
      placeholder: "Digite seu nome aqui...",
      key: "name"
    },
    {
      question: "Que legal te conhecer! O que te trouxe até aqui hoje?",
      type: "options",
      options: [
        { value: "ansiedade", label: "Lidar com ansiedade 😰", emoji: "🧘" },
        { value: "vicio", label: "Superar um vício 💪", emoji: "🌱" },
        { value: "estresse", label: "Reduzir o estresse 😓", emoji: "🌊" },
        { value: "apoio", label: "Buscar apoio emocional 💙", emoji: "🤗" },
        { value: "todos", label: "Um pouco de tudo 🌈", emoji: "✨" }
      ],
      key: "reason"
    },
    {
      question: "Entendi! E como você está se sentindo agora?",
      type: "options",
      options: [
        { value: "otimista", label: "Otimista e motivado(a) 😊", emoji: "🌟" },
        { value: "neutro", label: "Neutro, buscando melhorar 😐", emoji: "🎯" },
        { value: "dificil", label: "Passando por um momento difícil 😔", emoji: "🫂" },
        { value: "perdido", label: "Perdido(a), preciso de direção 🤔", emoji: "🧭" }
      ],
      key: "feeling"
    },
    {
      question: "Você já tentou alguma dessas práticas antes?",
      type: "multiple",
      options: [
        { value: "meditacao", label: "Meditação 🧘‍♀️" },
        { value: "terapia", label: "Terapia 💬" },
        { value: "exercicios", label: "Exercícios físicos 🏃" },
        { value: "grupos", label: "Grupos de apoio 👥" },
        { value: "nenhuma", label: "Nenhuma ainda 🆕" }
      ],
      key: "practices"
    },
    {
      question: "Perfeito! Qual é o seu principal objetivo aqui?",
      type: "options",
      options: [
        { value: "acompanhamento", label: "Acompanhar meu progresso diário 📊", emoji: "📈" },
        { value: "conversar", label: "Ter alguém para conversar 💬", emoji: "🗨️" },
        { value: "comunidade", label: "Conectar com outras pessoas 🤝", emoji: "👥" },
        { value: "relaxar", label: "Aprender a relaxar e meditar 🧘", emoji: "☮️" },
        { value: "tudo", label: "Aproveitar tudo que o app oferece! 🎉", emoji: "🚀" }
      ],
      key: "goal"
    }
  ];

  const handleQuizAnswer = (answer: string | string[]) => {
    const currentQuestion = quizQuestions[quizStep];
    
    if (currentQuestion.key === "name") {
      setUserName(answer as string);
      localStorage.setItem("userName", answer as string);
    }

    const answerText = Array.isArray(answer) 
      ? answer.join(", ") 
      : currentQuestion.type === "options" 
        ? currentQuestion.options?.find(opt => opt.value === answer)?.label || answer
        : answer;

    setQuizAnswers([...quizAnswers, {
      question: currentQuestion.question,
      answer: answerText
    }]);

    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      // Quiz completo
      localStorage.setItem("quizCompleted", "true");
      localStorage.setItem("quizAnswers", JSON.stringify([...quizAnswers, {
        question: currentQuestion.question,
        answer: answerText
      }]));
      setShowQuiz(false);
    }
  };

  const tabs = [
    { id: "dashboard" as TabType, label: "Início", icon: TrendingUp },
    { id: "tips" as TabType, label: "Dicas", icon: Lightbulb },
    { id: "progress" as TabType, label: "Progresso", icon: Heart },
    { id: "chat" as TabType, label: "Assistente", icon: MessageCircle },
    { id: "community" as TabType, label: "Comunidade", icon: Users },
    { id: "meditation" as TabType, label: "Meditação", icon: Wind },
  ];

  if (showQuiz) {
    return <QuizScreen 
      question={quizQuestions[quizStep]} 
      step={quizStep} 
      totalSteps={quizQuestions.length}
      onAnswer={handleQuizAnswer}
      userName={userName}
    />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-cyan-50">
      {/* Premium Modal */}
      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        onUpgrade={handleUpgradeToPremium}
      />

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Bem-Estar</h1>
                <p className="text-xs text-gray-500">Seu espaço de apoio</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-blue-400 to-green-400 text-white shadow-md"
                        : "text-gray-600 hover:bg-blue-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                );
              })}
              {!isPremium && (
                <PremiumBadge onClick={() => setShowPremiumModal(true)} />
              )}
              {isPremium && (
                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
                  <Crown className="w-4 h-4" />
                  <span>Premium</span>
                </div>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-blue-50"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-600" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-blue-400 to-green-400 text-white shadow-md"
                        : "text-gray-600 hover:bg-blue-50"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
              {!isPremium && (
                <button
                  onClick={() => {
                    setShowPremiumModal(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold"
                >
                  <Crown className="w-5 h-5" />
                  <span>Seja Premium</span>
                </button>
              )}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {userName && (
          <div className="mb-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                  Olá, {userName}! 👋
                </h2>
                <p className="text-gray-600 mt-1">
                  Estamos aqui para apoiar sua jornada de bem-estar
                </p>
              </div>
              {isPremium && (
                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  <Crown className="w-5 h-5" />
                  <span>Membro Premium</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab Content */}
        <div className="animate-in fade-in duration-300">
          {activeTab === "dashboard" && <Dashboard isPremium={isPremium} onUpgradeClick={() => setShowPremiumModal(true)} />}
          {activeTab === "tips" && <RecoveryTips isPremium={isPremium} onUpgradeClick={() => setShowPremiumModal(true)} />}
          {activeTab === "progress" && <DailyProgress isPremium={isPremium} onUpgradeClick={() => setShowPremiumModal(true)} />}
          {activeTab === "chat" && <ChatBot isPremium={isPremium} onUpgradeClick={() => setShowPremiumModal(true)} />}
          {activeTab === "community" && <Community isPremium={isPremium} onUpgradeClick={() => setShowPremiumModal(true)} />}
          {activeTab === "meditation" && <Meditation isPremium={isPremium} onUpgradeClick={() => setShowPremiumModal(true)} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-blue-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            Lembre-se: você não está sozinho. Estamos aqui para ajudar. 💙
          </p>
        </div>
      </footer>
    </div>
  );
}

interface QuizScreenProps {
  question: {
    question: string;
    type: string;
    placeholder?: string;
    options?: Array<{ value: string; label: string; emoji?: string }>;
  };
  step: number;
  totalSteps: number;
  onAnswer: (answer: string | string[]) => void;
  userName: string;
}

function QuizScreen({ question, step, totalSteps, onAnswer, userName }: QuizScreenProps) {
  const [textAnswer, setTextAnswer] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [step]);

  const handleSubmit = () => {
    if (question.type === "text" && textAnswer.trim()) {
      onAnswer(textAnswer.trim());
      setTextAnswer("");
    } else if (question.type === "multiple" && selectedOptions.length > 0) {
      onAnswer(selectedOptions);
      setSelectedOptions([]);
    }
  };

  const handleOptionClick = (value: string) => {
    if (question.type === "options") {
      onAnswer(value);
    } else if (question.type === "multiple") {
      setSelectedOptions(prev => 
        prev.includes(value) 
          ? prev.filter(v => v !== value)
          : [...prev, value]
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Elementos decorativos brasileiros */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl animate-bounce">🌴</div>
        <div className="absolute top-20 right-20 text-5xl animate-pulse">☀️</div>
        <div className="absolute bottom-20 left-20 text-5xl animate-bounce delay-100">🎉</div>
        <div className="absolute bottom-10 right-10 text-6xl animate-pulse delay-200">🌺</div>
        <div className="absolute top-1/2 left-5 text-4xl animate-bounce delay-300">🦜</div>
        <div className="absolute top-1/3 right-10 text-4xl animate-pulse delay-150">⚽</div>
      </div>

      <div className={`w-full max-w-2xl transition-all duration-300 ${isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}>
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-bold text-sm">Passo {step + 1} de {totalSteps}</span>
            <Sparkles className="w-5 h-5 text-yellow-200 animate-pulse" />
          </div>
          <div className="h-3 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-500 rounded-full"
              style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Card Principal */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 transform hover:scale-[1.02] transition-transform">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4 animate-bounce">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
              {step === 0 && "Vamos começar! 🚀"}
              {step === 1 && `Prazer, ${userName}! 🤝`}
              {step === 2 && "Conte mais pra gente! 💭"}
              {step === 3 && "Que experiências você já teve? 🌟"}
              {step === 4 && "Última pergunta! 🎯"}
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 font-medium">
              {question.question}
            </p>
          </div>

          {/* Input de Texto */}
          {question.type === "text" && (
            <div className="space-y-4">
              <input
                type="text"
                value={textAnswer}
                onChange={(e) => setTextAnswer(e.target.value)}
                placeholder={question.placeholder}
                className="w-full px-6 py-4 text-lg border-3 border-blue-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-400 focus:border-blue-400 transition-all"
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                autoFocus
              />
              <button
                onClick={handleSubmit}
                disabled={!textAnswer.trim()}
                className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-4 px-6 rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 text-lg"
              >
                Continuar
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Opções Simples */}
          {question.type === "options" && (
            <div className="grid grid-cols-1 gap-3">
              {question.options?.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleOptionClick(option.value)}
                  className="group relative bg-gradient-to-r from-blue-50 to-green-50 hover:from-blue-100 hover:to-green-100 border-3 border-blue-200 hover:border-blue-400 rounded-2xl p-5 text-left transition-all transform hover:scale-105 hover:shadow-xl"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-4xl group-hover:scale-125 transition-transform">
                      {option.emoji}
                    </span>
                    <span className="text-lg font-semibold text-gray-800 flex-1">
                      {option.label}
                    </span>
                    <ArrowRight className="w-6 h-6 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Múltipla Escolha */}
          {question.type === "multiple" && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 text-center mb-4">
                Pode escolher mais de uma opção! 😉
              </p>
              <div className="grid grid-cols-1 gap-3">
                {question.options?.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleOptionClick(option.value)}
                    className={`relative border-3 rounded-2xl p-4 text-left transition-all transform hover:scale-105 ${
                      selectedOptions.includes(option.value)
                        ? 'bg-gradient-to-r from-green-400 to-blue-500 border-green-500 text-white shadow-xl scale-105'
                        : 'bg-white border-blue-200 hover:border-blue-400 text-gray-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedOptions.includes(option.value)
                          ? 'border-white bg-white'
                          : 'border-blue-300'
                      }`}>
                        {selectedOptions.includes(option.value) && (
                          <div className="w-3 h-3 rounded-full bg-green-500" />
                        )}
                      </div>
                      <span className="text-lg font-semibold flex-1">
                        {option.label}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              <button
                onClick={handleSubmit}
                disabled={selectedOptions.length === 0}
                className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-4 px-6 rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 text-lg mt-4"
              >
                Continuar
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Mensagem de Apoio */}
        <div className="mt-6 text-center">
          <p className="text-white font-bold text-lg drop-shadow-lg">
            Estamos aqui pra te apoiar nessa jornada! 💪✨
          </p>
        </div>
      </div>
    </div>
  );
}

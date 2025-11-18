"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Wind, Heart, Moon, Sun, Crown, Lock } from "lucide-react";
import AdBanner from "./AdBanner";

interface Exercise {
  id: string;
  name: string;
  description: string;
  duration: number;
  icon: any;
  color: string;
  breathPattern: { inhale: number; hold: number; exhale: number };
  isPremium?: boolean;
}

interface MeditationProps {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export default function Meditation({ isPremium, onUpgradeClick }: MeditationProps) {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [phaseTime, setPhaseTime] = useState(0);
  const [completedSessions, setCompletedSessions] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const exercises: Exercise[] = [
    {
      id: "calm",
      name: "Respiração Calmante",
      description: "Técnica 4-4-4 para reduzir ansiedade rapidamente",
      duration: 300,
      icon: Wind,
      color: "blue",
      breathPattern: { inhale: 4, hold: 4, exhale: 4 },
      isPremium: false,
    },
    {
      id: "energy",
      name: "Respiração Energizante",
      description: "Aumente sua energia e foco com respiração rápida",
      duration: 180,
      icon: Sun,
      color: "orange",
      breathPattern: { inhale: 2, hold: 1, exhale: 2 },
      isPremium: false,
    },
    {
      id: "sleep",
      name: "Respiração para Dormir",
      description: "Técnica 4-7-8 para relaxamento profundo",
      duration: 420,
      icon: Moon,
      color: "purple",
      breathPattern: { inhale: 4, hold: 7, exhale: 8 },
      isPremium: true,
    },
    {
      id: "stress",
      name: "Alívio de Estresse",
      description: "Respiração profunda para momentos de tensão",
      duration: 240,
      icon: Heart,
      color: "green",
      breathPattern: { inhale: 5, hold: 5, exhale: 5 },
      isPremium: false,
    },
    {
      id: "focus",
      name: "Foco e Concentração Premium",
      description: "Meditação avançada para máxima produtividade",
      duration: 600,
      icon: Wind,
      color: "indigo",
      breathPattern: { inhale: 6, hold: 6, exhale: 6 },
      isPremium: true,
    },
    {
      id: "healing",
      name: "Cura Emocional Premium",
      description: "Técnica terapêutica para processar emoções difíceis",
      duration: 900,
      icon: Heart,
      color: "pink",
      breathPattern: { inhale: 5, hold: 7, exhale: 9 },
      isPremium: true,
    },
  ];

  useEffect(() => {
    const stored = localStorage.getItem("completedMeditations");
    if (stored) {
      setCompletedSessions(parseInt(stored));
    }
  }, []);

  useEffect(() => {
    if (isActive && selectedExercise) {
      intervalRef.current = setInterval(() => {
        setPhaseTime((prev) => {
          const pattern = selectedExercise.breathPattern;
          const maxTime =
            phase === "inhale"
              ? pattern.inhale
              : phase === "hold"
              ? pattern.hold
              : pattern.exhale;

          if (prev >= maxTime) {
            if (phase === "inhale") {
              setPhase("hold");
            } else if (phase === "hold") {
              setPhase("exhale");
            } else {
              setPhase("inhale");
            }
            return 0;
          }
          return prev + 1;
        });

        setTimeLeft((prev) => {
          if (prev <= 1) {
            stopExercise(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, phase, selectedExercise]);

  const startExercise = (exercise: Exercise) => {
    if (exercise.isPremium && !isPremium) {
      onUpgradeClick();
      return;
    }
    setSelectedExercise(exercise);
    setTimeLeft(exercise.duration);
    setPhase("inhale");
    setPhaseTime(0);
    setIsActive(true);
  };

  const stopExercise = (completed: boolean = false) => {
    setIsActive(false);
    if (completed && selectedExercise) {
      const newTotal = completedSessions + 1;
      setCompletedSessions(newTotal);
      localStorage.setItem("completedMeditations", newTotal.toString());
    }
  };

  const resetExercise = () => {
    if (selectedExercise) {
      setTimeLeft(selectedExercise.duration);
      setPhase("inhale");
      setPhaseTime(0);
      setIsActive(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getPhaseInstruction = () => {
    if (phase === "inhale") return "Inspire profundamente";
    if (phase === "hold") return "Segure a respiração";
    return "Expire lentamente";
  };

  const getPhaseProgress = () => {
    if (!selectedExercise) return 0;
    const pattern = selectedExercise.breathPattern;
    const maxTime =
      phase === "inhale"
        ? pattern.inhale
        : phase === "hold"
        ? pattern.hold
        : pattern.exhale;
    return (phaseTime / maxTime) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Meditação e Respiração
        </h2>
        <p className="text-gray-600 mt-1">
          Pratique exercícios guiados para relaxar e encontrar equilíbrio
        </p>
      </div>

      {/* Ad Banner for Free Users */}
      {!isPremium && <AdBanner position="top" />}

      {/* Stats */}
      <div className="bg-gradient-to-r from-purple-400 to-blue-400 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm mb-1">Sessões Completadas</p>
            <p className="text-4xl font-bold">{completedSessions}</p>
          </div>
          <Wind className="w-16 h-16 text-white opacity-50" />
        </div>
      </div>

      {/* Premium Upsell */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">
                Desbloqueie Meditações Exclusivas! 🧘
              </h3>
              <p className="text-white/90 text-sm mb-3">
                Acesse meditações avançadas para sono profundo, foco intenso e cura emocional.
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

      {/* Exercise Selection */}
      {!selectedExercise && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {exercises.map((exercise) => {
            const Icon = exercise.icon;
            const isLocked = exercise.isPremium && !isPremium;
            return (
              <div
                key={exercise.id}
                onClick={() => startExercise(exercise)}
                className={`bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-${exercise.color}-300 relative ${
                  isLocked ? "opacity-75" : ""
                }`}
              >
                {isLocked && (
                  <div className="absolute top-3 right-3 bg-yellow-400 text-white p-2 rounded-full">
                    <Lock className="w-4 h-4" />
                  </div>
                )}
                <div className={`w-12 h-12 bg-${exercise.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-7 h-7 text-${exercise.color}-500`} />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
                  {exercise.name}
                  {exercise.isPremium && (
                    <Crown className="w-4 h-4 text-yellow-500" />
                  )}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {exercise.description}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    {Math.floor(exercise.duration / 60)} minutos
                  </span>
                  <span className={`px-3 py-1 bg-${exercise.color}-100 text-${exercise.color}-700 rounded-full font-medium`}>
                    {exercise.breathPattern.inhale}-
                    {exercise.breathPattern.hold}-
                    {exercise.breathPattern.exhale}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Active Exercise */}
      {selectedExercise && (
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
              {selectedExercise.name}
              {selectedExercise.isPremium && (
                <Crown className="w-6 h-6 text-yellow-500" />
              )}
            </h3>
            <p className="text-gray-600">{selectedExercise.description}</p>
          </div>

          {/* Breathing Circle */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative w-64 h-64 mb-6">
              <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-${selectedExercise.color}-200 to-${selectedExercise.color}-400 opacity-20`} />
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-br from-${selectedExercise.color}-400 to-${selectedExercise.color}-600 transition-all duration-1000 ease-in-out`}
                style={{
                  transform: `scale(${
                    phase === "inhale"
                      ? 0.6 + (phaseTime / selectedExercise.breathPattern.inhale) * 0.4
                      : phase === "hold"
                      ? 1
                      : 1 - (phaseTime / selectedExercise.breathPattern.exhale) * 0.4
                  })`,
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <p className="text-6xl font-bold mb-2">
                  {selectedExercise.breathPattern[phase] - phaseTime}
                </p>
                <p className="text-lg font-medium">{getPhaseInstruction()}</p>
              </div>
            </div>

            <div className="w-full max-w-md mb-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r from-${selectedExercise.color}-400 to-${selectedExercise.color}-600 transition-all duration-300`}
                  style={{ width: `${getPhaseProgress()}%` }}
                />
              </div>
            </div>

            <p className="text-2xl font-bold text-gray-800">
              {formatTime(timeLeft)}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setIsActive(!isActive)}
              className={`flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-${selectedExercise.color}-400 to-${selectedExercise.color}-600 text-white rounded-lg hover:shadow-lg transition-all`}
            >
              {isActive ? (
                <>
                  <Pause className="w-6 h-6" />
                  <span className="font-medium">Pausar</span>
                </>
              ) : (
                <>
                  <Play className="w-6 h-6" />
                  <span className="font-medium">
                    {timeLeft === selectedExercise.duration ? "Iniciar" : "Continuar"}
                  </span>
                </>
              )}
            </button>
            <button
              onClick={resetExercise}
              className="p-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
            <button
              onClick={() => {
                stopExercise();
                setSelectedExercise(null);
              }}
              className="px-6 py-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Voltar
            </button>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-100">
        <h3 className="text-lg font-bold text-gray-800 mb-3">
          💡 Dicas para Meditação
        </h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-1">•</span>
            <span>Encontre um lugar tranquilo e confortável</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-1">•</span>
            <span>Mantenha a coluna ereta mas relaxada</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-1">•</span>
            <span>Respire pelo nariz quando possível</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-1">•</span>
            <span>Pratique regularmente para melhores resultados</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-1">•</span>
            <span>Não force - deixe a respiração fluir naturalmente</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

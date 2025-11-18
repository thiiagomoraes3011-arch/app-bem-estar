"use client";

import { useState, useEffect } from "react";
import { Plus, Calendar, Smile, Target, Save, Trash2, Crown, Lock, TrendingUp, BarChart3 } from "lucide-react";
import AdBanner from "./AdBanner";

interface ProgressEntry {
  id: string;
  date: string;
  mood: number;
  reflection: string;
  goals: string[];
}

interface DailyProgressProps {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export default function DailyProgress({ isPremium, onUpgradeClick }: DailyProgressProps) {
  const [entries, setEntries] = useState<ProgressEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mood, setMood] = useState(5);
  const [reflection, setReflection] = useState("");
  const [goalInput, setGoalInput] = useState("");
  const [goals, setGoals] = useState<string[]>([]);

  useEffect(() => {
    const storedEntries = localStorage.getItem("progressEntries");
    if (storedEntries) {
      setEntries(JSON.parse(storedEntries));
    }
  }, []);

  const saveEntry = () => {
    if (!reflection.trim()) {
      alert("Por favor, escreva uma reflexão antes de salvar.");
      return;
    }

    const newEntry: ProgressEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      mood,
      reflection,
      goals,
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem("progressEntries", JSON.stringify(updatedEntries));

    // Reset form
    setMood(5);
    setReflection("");
    setGoals([]);
    setShowForm(false);
  };

  const deleteEntry = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este registro?")) {
      const updatedEntries = entries.filter((entry) => entry.id !== id);
      setEntries(updatedEntries);
      localStorage.setItem("progressEntries", JSON.stringify(updatedEntries));
    }
  };

  const addGoal = () => {
    if (goalInput.trim() && goals.length < 5) {
      setGoals([...goals, goalInput.trim()]);
      setGoalInput("");
    }
  };

  const removeGoal = (index: number) => {
    setGoals(goals.filter((_, i) => i !== index));
  };

  const getMoodEmoji = (moodValue: number) => {
    if (moodValue <= 3) return "😢";
    if (moodValue <= 5) return "😐";
    if (moodValue <= 7) return "🙂";
    return "😊";
  };

  // Calculate stats for premium users
  const calculateStats = () => {
    if (entries.length === 0) return null;
    const avgMood = entries.reduce((sum, e) => sum + e.mood, 0) / entries.length;
    const last7Days = entries.slice(0, 7);
    const trend = last7Days.length >= 2 
      ? last7Days[0].mood - last7Days[last7Days.length - 1].mood
      : 0;
    return { avgMood: avgMood.toFixed(1), trend };
  };

  const stats = calculateStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Registro de Progresso</h2>
          <p className="text-gray-600 mt-1">
            Acompanhe sua jornada dia a dia
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-400 to-green-400 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">Novo Registro</span>
        </button>
      </div>

      {/* Ad Banner for Free Users */}
      {!isPremium && <AdBanner position="top" />}

      {/* Premium Stats */}
      {isPremium && stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl p-5 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 className="w-6 h-6" />
              <Crown className="w-5 h-5 opacity-70" />
            </div>
            <p className="text-sm opacity-90 mb-1">Humor Médio</p>
            <p className="text-3xl font-bold">{stats.avgMood}/10</p>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-emerald-400 rounded-xl p-5 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-6 h-6" />
              <Crown className="w-5 h-5 opacity-70" />
            </div>
            <p className="text-sm opacity-90 mb-1">Tendência (7 dias)</p>
            <p className="text-3xl font-bold">
              {stats.trend > 0 ? "📈" : stats.trend < 0 ? "📉" : "➡️"}
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl p-5 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-6 h-6" />
              <Crown className="w-5 h-5 opacity-70" />
            </div>
            <p className="text-sm opacity-90 mb-1">Total de Registros</p>
            <p className="text-3xl font-bold">{entries.length}</p>
          </div>
        </div>
      )}

      {/* Premium Upsell for Free Users */}
      {!isPremium && entries.length >= 3 && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">
                Desbloqueie Relatórios Detalhados! 📊
              </h3>
              <p className="text-white/90 text-sm mb-3">
                Veja estatísticas avançadas, gráficos de evolução e insights personalizados sobre seu progresso.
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

      {/* New Entry Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Como você está hoje?
          </h3>

          {/* Mood Selector */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
              <Smile className="w-4 h-4" />
              Humor (1-10)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="10"
                value={mood}
                onChange={(e) => setMood(Number(e.target.value))}
                className="flex-1 h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-3xl">{getMoodEmoji(mood)}</span>
              <span className="text-2xl font-bold text-gray-800 w-12 text-center">
                {mood}
              </span>
            </div>
          </div>

          {/* Reflection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reflexão do Dia
            </label>
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Como foi seu dia? O que você sentiu? Quais desafios enfrentou?"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none resize-none"
              rows={4}
            />
          </div>

          {/* Goals */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Target className="w-4 h-4" />
              Metas para Amanhã (máx. 5)
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addGoal()}
                placeholder="Digite uma meta e pressione Enter"
                className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                disabled={goals.length >= 5}
              />
              <button
                onClick={addGoal}
                disabled={goals.length >= 5}
                className="px-4 py-2 bg-green-400 text-white rounded-lg hover:bg-green-500 disabled:bg-gray-300 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2">
              {goals.map((goal, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                >
                  <span className="text-gray-700">{goal}</span>
                  <button
                    onClick={() => removeGoal(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={saveEntry}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-400 to-green-400 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <Save className="w-5 h-5" />
              <span className="font-medium">Salvar Registro</span>
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Entries List */}
      <div className="space-y-4">
        {entries.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-md">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Nenhum registro ainda
            </h3>
            <p className="text-gray-600">
              Comece sua jornada criando seu primeiro registro diário
            </p>
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{getMoodEmoji(entry.mood)}</span>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {new Date(entry.date).toLocaleDateString("pt-BR", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                    <p className="text-sm text-gray-500">
                      Humor: {entry.mood}/10
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="text-red-500 hover:text-red-700 p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-gray-700 leading-relaxed">{entry.reflection}</p>
              </div>

              {entry.goals.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Metas definidas:
                  </p>
                  <div className="space-y-1">
                    {entry.goals.map((goal, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <Target className="w-4 h-4 text-green-500" />
                        <span>{goal}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Ad Banner for Free Users */}
      {!isPremium && <AdBanner position="bottom" />}
    </div>
  );
}

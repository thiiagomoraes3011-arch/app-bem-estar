"use client";

import { useState, useEffect, useRef } from "react";
import { Send, Bot, User, Crown, Sparkles } from "lucide-react";
import AdBanner from "./AdBanner";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface ChatBotProps {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export default function ChatBot({ isPremium, onUpgradeClick }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedMessages = localStorage.getItem("chatMessages");
    if (storedMessages) {
      const parsed = JSON.parse(storedMessages);
      setMessages(
        parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }))
      );
      setMessageCount(parsed.filter((m: any) => m.sender === "user").length);
    } else {
      // Welcome message
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: isPremium 
          ? "Olá! Eu sou seu assistente Premium de bem-estar. Tenho acesso a dicas personalizadas com IA e posso te ajudar de forma ainda mais completa. Como posso ajudar você hoje? 👑"
          : "Olá! Eu sou seu assistente de bem-estar. Estou aqui para ajudar você com dicas sobre como lidar com ansiedade, vícios e promover seu bem-estar emocional. Como posso ajudar você hoje?",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [isPremium]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("chatMessages", JSON.stringify(messages));
    }
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Premium responses
    if (isPremium) {
      if (lowerMessage.includes("ansiedade") || lowerMessage.includes("ansioso")) {
        return "🌟 **Resposta Premium Personalizada**\n\nEntendo sua ansiedade. Com base em técnicas avançadas de terapia cognitivo-comportamental:\n\n1. **Técnica 5-4-3-2-1**: Identifique 5 coisas que vê, 4 que toca, 3 que ouve, 2 que cheira, 1 que saboreia\n2. **Journaling estruturado**: Escreva 3 gatilhos específicos e 3 estratégias de enfrentamento\n3. **Exposição gradual**: Liste suas ansiedades de 1-10 e enfrente da menor para maior\n\n💎 Acesse meditações exclusivas Premium na seção Meditação!";
      }
    }

    // Free user limit
    if (!isPremium && messageCount >= 10) {
      return "Você atingiu o limite de 10 mensagens do plano gratuito. 😊\n\n✨ Seja Premium para:\n• Conversas ilimitadas\n• Respostas personalizadas com IA\n• Dicas avançadas exclusivas\n• Acesso prioritário\n\nClique no botão 'Seja Premium' no topo da página!";
    }

    // Ansiedade
    if (
      lowerMessage.includes("ansiedade") ||
      lowerMessage.includes("ansioso") ||
      lowerMessage.includes("ansiosa") ||
      lowerMessage.includes("nervoso")
    ) {
      return "Entendo que a ansiedade pode ser desafiadora. Aqui estão algumas dicas:\n\n1. Pratique respiração profunda (4 segundos inspirando, 4 segundos segurando, 4 segundos expirando)\n2. Tente identificar o que está causando a ansiedade\n3. Faça uma pausa e pratique mindfulness\n4. Exercícios físicos leves podem ajudar\n5. Converse com alguém de confiança\n\nLembre-se: você pode usar nossa seção de Meditação para exercícios guiados!";
    }

    // Vícios
    if (
      lowerMessage.includes("vício") ||
      lowerMessage.includes("viciado") ||
      lowerMessage.includes("dependência") ||
      lowerMessage.includes("parar de")
    ) {
      return "Superar um vício é uma jornada corajosa. Aqui estão algumas estratégias:\n\n1. Reconheça o problema - você já deu o primeiro passo!\n2. Identifique seus gatilhos\n3. Crie uma rede de apoio (nossa Comunidade pode ajudar!)\n4. Substitua hábitos ruins por saudáveis\n5. Celebre pequenas vitórias\n6. Seja gentil consigo mesmo nas recaídas\n\nConsidere buscar ajuda profissional também. Você não está sozinho!";
    }

    // Meditação
    if (
      lowerMessage.includes("meditar") ||
      lowerMessage.includes("meditação") ||
      lowerMessage.includes("respiração") ||
      lowerMessage.includes("relaxar")
    ) {
      return "A meditação é uma ferramenta poderosa! Benefícios:\n\n✓ Reduz estresse e ansiedade\n✓ Melhora o foco\n✓ Promove bem-estar emocional\n✓ Ajuda no controle de impulsos\n\nDica: Comece com apenas 5 minutos por dia. Visite nossa seção de Meditação para exercícios guiados de respiração!";
    }

    // Motivação
    if (
      lowerMessage.includes("desistir") ||
      lowerMessage.includes("difícil") ||
      lowerMessage.includes("não consigo") ||
      lowerMessage.includes("impossível")
    ) {
      return "Eu entendo que está difícil, mas você é mais forte do que imagina! 💪\n\nLembre-se:\n• Progresso não é linear\n• Cada dia é uma nova oportunidade\n• Pequenos passos levam a grandes mudanças\n• Você já chegou até aqui - isso é incrível!\n\nO que você pode fazer AGORA para se sentir 1% melhor?";
    }

    // Sono
    if (
      lowerMessage.includes("sono") ||
      lowerMessage.includes("dormir") ||
      lowerMessage.includes("insônia")
    ) {
      return "O sono é fundamental para o bem-estar! Dicas para melhorar:\n\n1. Mantenha horários regulares\n2. Evite telas 1h antes de dormir\n3. Crie um ambiente confortável\n4. Pratique relaxamento antes de deitar\n5. Evite cafeína à tarde\n6. Exercite-se durante o dia\n\nTente nossa meditação guiada antes de dormir!";
    }

    // Estresse
    if (
      lowerMessage.includes("estresse") ||
      lowerMessage.includes("estressado") ||
      lowerMessage.includes("pressão")
    ) {
      return "O estresse é uma resposta natural, mas podemos gerenciá-lo:\n\n1. Identifique as fontes de estresse\n2. Pratique técnicas de respiração\n3. Organize suas tarefas por prioridade\n4. Tire pausas regulares\n5. Pratique atividades que você gosta\n6. Conecte-se com outras pessoas\n\nLembre-se de usar nosso registro de progresso para acompanhar seus sentimentos!";
    }

    // Resposta padrão
    const defaultResponses = [
      "Obrigado por compartilhar isso comigo. Posso ajudar com dicas sobre ansiedade, vícios, meditação, sono e bem-estar geral. Sobre o que você gostaria de conversar?",
      "Estou aqui para apoiar você. Posso oferecer orientações sobre como lidar com desafios emocionais. O que está em sua mente agora?",
      "Entendo. Lembre-se que você pode explorar nossa seção de Meditação para relaxar, ou a Comunidade para se conectar com outras pessoas. Como posso ajudar especificamente?",
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    // Check free user limit
    if (!isPremium && messageCount >= 10) {
      const limitMessage: Message = {
        id: Date.now().toString(),
        text: "Você atingiu o limite de 10 mensagens do plano gratuito. 😊\n\n✨ Seja Premium para conversas ilimitadas e respostas personalizadas!",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, limitMessage]);
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessageCount(prev => prev + 1);
    setInput("");
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Premium Badge */}
      {isPremium && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-4 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <Crown className="w-6 h-6" />
            <div>
              <p className="font-bold">Modo Premium Ativo</p>
              <p className="text-sm opacity-90">Conversas ilimitadas e respostas personalizadas com IA</p>
            </div>
          </div>
        </div>
      )}

      {/* Free User Limit Warning */}
      {!isPremium && messageCount >= 7 && (
        <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-orange-800 font-semibold">
                Você usou {messageCount}/10 mensagens gratuitas
              </p>
              <p className="text-orange-700 text-sm mt-1">
                Seja Premium para conversas ilimitadas e dicas personalizadas!
              </p>
              <button
                onClick={onUpgradeClick}
                className="mt-2 bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-700 transition-colors"
              >
                Desbloquear Premium
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ad Banner for Free Users */}
      {!isPremium && <AdBanner position="top" />}

      <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-[calc(100vh-20rem)]">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-400 to-green-400 p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <Bot className="w-7 h-7 text-blue-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                Assistente de Bem-Estar {isPremium && "Premium"}
              </h2>
              <p className="text-blue-50 text-sm">
                {isPremium ? "Respostas personalizadas com IA" : "Sempre aqui para ajudar"}
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === "user"
                    ? "bg-blue-500"
                    : isPremium 
                    ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                    : "bg-gradient-to-br from-green-400 to-blue-400"
                }`}
              >
                {message.sender === "user" ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-white" />
                )}
              </div>
              <div
                className={`max-w-[80%] sm:max-w-[70%] ${
                  message.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-white text-gray-800 shadow-md"
                  }`}
                >
                  <p className="whitespace-pre-line text-sm sm:text-base leading-relaxed">
                    {message.text}
                  </p>
                </div>
                <p className="text-xs text-gray-400 mt-1 px-2">
                  {message.timestamp.toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                isPremium 
                  ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                  : "bg-gradient-to-br from-green-400 to-blue-400"
              }`}>
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 shadow-md">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              placeholder={
                !isPremium && messageCount >= 10
                  ? "Limite atingido - Seja Premium para continuar"
                  : "Digite sua mensagem..."
              }
              disabled={!isPremium && messageCount >= 10}
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || (!isPremium && messageCount >= 10)}
              className="px-6 py-3 bg-gradient-to-r from-blue-400 to-green-400 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

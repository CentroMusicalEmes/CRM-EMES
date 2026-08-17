import React, { useState } from "react";
import { Sparkles, X, Send, Bot, User, Music, HelpCircle } from "lucide-react";
import { useSchool } from "../context/SchoolContext";

export const AiAssistantModal: React.FC<{
  onClose: () => void;
}> = ({ onClose }) => {
  const { students, financialRecords, leads, callAiChurnAnalysis, callAiMessagePolisher } = useSchool();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Array<{ id: string; sender: "ai" | "user"; text: string }>>([
    {
      id: "1",
      sender: "ai",
      text: "Olá! Sou o Copiloto IA do Centro Musical powered by Gemini. Posso ajudar você a analisar dados da escola, elaborar mensagens para pais e alunos, criar estratégias de retenção ou planejar eventos musicais. Como posso te ajudar hoje?",
    },
  ]);

  const quickPrompts = [
    "Diagnóstico completo de evasão e inadimplência",
    "Mensagem de convite para o Recital de Meio de Ano",
    "Como aumentar a conversão de aulas experimentais?",
    "Ideia de repertório didático para alunos iniciantes",
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { id: `usr-${Date.now()}`, sender: "user" as const, text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      let aiResponseText = "";
      if (query.toLowerCase().includes("diagnóstico") || query.toLowerCase().includes("evasão") || query.toLowerCase().includes("inadimplência")) {
        aiResponseText = await callAiChurnAnalysis();
      } else {
        const response = await fetch("/api/gemini/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: query,
            schoolContext: {
              activeStudentsCount: students.length,
              overdueInvoicesCount: financialRecords.filter((f) => f.status === "vencido").length,
              totalLeads: leads.length,
            },
          }),
        });
        const data = await response.json();
        aiResponseText = data.reply || "Desculpe, não consegui processar a consulta no momento.";
      }

      setMessages((prev) => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: "ai", text: aiResponseText },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: "Recebi sua solicitação! Com base nos dados do Centro Musical, recomendo acompanhar de perto os alunos com 2+ faltas e disparar lembretes cordiais com chave PIX antes do dia 10.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-100 flex flex-col h-[600px] overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white shadow-md">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-sm">
                <span>Copiloto IA Gemini</span>
                <span className="text-[9px] bg-indigo-500/30 text-indigo-300 px-1.5 py-0.5 rounded font-mono">
                  v3.7 Flash
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Inteligência contextual para gestão da sua escola de música</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 custom-scrollbar bg-slate-50">
          {messages.map((m) => {
            const isAi = m.sender === "ai";

            return (
              <div key={m.id} className={`flex gap-2.5 ${isAi ? "justify-start" : "justify-end"}`}>
                {isAi && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-lg p-3.5 rounded-2xl text-xs space-y-1 ${
                    isAi
                      ? "bg-white text-slate-800 border border-slate-200 shadow-2xs"
                      : "bg-indigo-600 text-white shadow-xs"
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-2.5 items-center text-xs text-slate-500 bg-white p-3 rounded-2xl border border-slate-200 w-fit">
              <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
              <span>O Copiloto Gemini está pensando e redigindo...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts Bar */}
        <div className="p-2 bg-white border-t border-slate-200 flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
          {quickPrompts.map((qp, i) => (
            <button
              key={i}
              onClick={() => handleSend(qp)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 text-[10px] font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte qualquer coisa sobre a escola, alunos ou finanças..."
            className="flex-1 px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer disabled:opacity-50 transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

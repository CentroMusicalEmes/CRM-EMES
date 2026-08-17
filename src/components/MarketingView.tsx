import React, { useState } from "react";
import {
  Megaphone,
  Sparkles,
  Instagram,
  MessageSquare,
  TrendingUp,
  Target,
  Copy,
  Check,
  Plus,
  ArrowRight,
  Music,
} from "lucide-react";
import { useSchool } from "../context/SchoolContext";

export const MarketingView: React.FC = () => {
  const { callAiMarketingPost, pushNotification } = useSchool();

  const [campaignTopic, setCampaignTopic] = useState("Matrículas Abertas para Piano e Teclado");
  const [targetAudience, setTargetAudience] = useState("Pais de crianças e adolescentes (7 a 15 anos)");
  const [channel, setChannel] = useState("Instagram");
  const [generatedCopy, setGeneratedCopy] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [copied, setCopied] = useState(false);

  const campaigns = [
    {
      id: "1",
      name: "Campanha Volta às Aulas / 2º Semestre",
      channel: "Instagram Ads",
      leadsGenerated: 24,
      cost: "R$ 320,00",
      status: "ativa",
      conversionRate: "28%",
    },
    {
      id: "2",
      name: "Aula Experimental Gratuita Bateria",
      channel: "Google Ads",
      leadsGenerated: 18,
      cost: "R$ 210,00",
      status: "ativa",
      conversionRate: "33%",
    },
    {
      id: "3",
      name: "Indicação Premiada de Amigos",
      channel: "WhatsApp Broadcast",
      leadsGenerated: 12,
      cost: "R$ 0,00",
      status: "pausada",
      conversionRate: "50%",
    },
  ];

  const handleGenerateCopy = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingAi(true);
    const result = await callAiMarketingPost(campaignTopic, targetAudience, channel);
    setGeneratedCopy(result);
    setLoadingAi(false);
    pushNotification("success", "Conteúdo de marketing criado com sucesso!");
  };

  const handleCopyText = () => {
    if (!generatedCopy) return;
    navigator.clipboard.writeText(generatedCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    pushNotification("info", "Texto copiado para a área de transferência!");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-indigo-600" />
            Marketing & Captação de Alunos
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Gerenciador de campanhas, canais de aquisição e gerador de anúncios com inteligência artificial.
          </p>
        </div>
      </div>

      {/* Main Grid: AI Copy Generator & Active Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 6 cols: AI Campaign Generator */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">
                Gerador de Campanhas & Anúncios IA
              </h3>
              <p className="text-[11px] text-slate-500">
                Crie posts para Instagram, roteiros de Reels e copies de WhatsApp focados em conversão.
              </p>
            </div>
          </div>

          <form onSubmit={handleGenerateCopy} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Tema da Campanha / Instrumento
              </label>
              <input
                type="text"
                value={campaignTopic}
                onChange={(e) => setCampaignTopic(e.target.value)}
                placeholder="Ex: Matrículas Abertas para Canto e Coral Infantil"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Público-Alvo
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="Ex: Adultos que sonham em tocar violão ou teclado"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Canal de Publicação</label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Instagram">Instagram Feed & Carrossel</option>
                <option value="Reels / TikTok">Roteiro de Reels / TikTok (Vídeo curto)</option>
                <option value="WhatsApp">Disparo de WhatsApp para Lista de Espera</option>
                <option value="Google Ads">Anúncio Google Ads (Títulos e Descrições)</option>
              </select>
            </div>

            <button
              id="btn-generate-marketing"
              type="submit"
              disabled={loadingAi}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${loadingAi ? "animate-spin" : ""}`} />
              <span>{loadingAi ? "Criando Anúncio com Gemini 3.7..." : "Gerar Conteúdo com IA"}</span>
            </button>
          </form>

          {/* Generated Result Box */}
          {generatedCopy && (
            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-indigo-200 text-xs text-slate-800 space-y-2 animate-in fade-in duration-150">
              <div className="flex items-center justify-between font-bold text-indigo-900 border-b border-indigo-200 pb-2">
                <span>Resultado Gerado:</span>
                <button
                  onClick={handleCopyText}
                  className="flex items-center gap-1 text-[11px] text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copiado!" : "Copiar"}</span>
                </button>
              </div>
              <div className="whitespace-pre-line leading-relaxed text-slate-700 max-h-72 overflow-y-auto custom-scrollbar">
                {generatedCopy}
              </div>
            </div>
          )}
        </div>

        {/* Right 6 cols: Active Campaigns & Metrics */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600" />
              Desempenho de Campanhas de Captação
            </h3>

            <div className="space-y-3">
              {campaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">{camp.name}</h4>
                      <span className="text-[11px] text-indigo-600 font-medium">{camp.channel}</span>
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        camp.status === "ativa"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {camp.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-200 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Leads</span>
                      <span className="font-bold text-slate-900">{camp.leadsGenerated}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Investimento</span>
                      <span className="font-bold text-slate-900">{camp.cost}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Conversão</span>
                      <span className="font-bold text-emerald-600">{camp.conversionRate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

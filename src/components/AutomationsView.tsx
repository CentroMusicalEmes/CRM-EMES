import React, { useState } from "react";
import {
  Zap,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Clock,
  UserCheck,
  Calendar,
  Sparkles,
  Play,
  Settings,
} from "lucide-react";
import { useSchool } from "../context/SchoolContext";

interface AutomationRule {
  id: string;
  title: string;
  trigger: string;
  action: string;
  channel: string;
  isActive: boolean;
  dispatchesToday: number;
}

export const AutomationsView: React.FC = () => {
  const { pushNotification, sendWhatsAppMessage } = useSchool();

  const [rules, setRules] = useState<AutomationRule[]>([
    {
      id: "rule-1",
      title: "Boas-vindas Instantâneas para Novo Lead",
      trigger: "Quando um novo lead chega pelo Instagram ou Site",
      action: "Enviar apresentação da escola e convite para aula experimental gratuita",
      channel: "WhatsApp",
      isActive: true,
      dispatchesToday: 4,
    },
    {
      id: "rule-2",
      title: "Aviso Imediato de Falta aos Responsáveis",
      trigger: "Quando o professor marca 'Falta' na chamada diária",
      action: "Disparar mensagem no WhatsApp dos pais notificando a ausência e oferecendo reposição",
      channel: "WhatsApp",
      isActive: true,
      dispatchesToday: 2,
    },
    {
      id: "rule-3",
      title: "Régua de Cobrança Preventiva & Vencimento",
      trigger: "3 dias antes do vencimento e no dia do vencimento",
      action: "Enviar lembrete amigável com chave PIX e valor com desconto",
      channel: "WhatsApp",
      isActive: true,
      dispatchesToday: 7,
    },
    {
      id: "rule-4",
      title: "Alerta de Risco de Evasão (2+ Faltas Consecutivas)",
      trigger: "Quando um aluno acumula 2 faltas consecutivas",
      action: "Gerar tarefa prioritária para a coordenação pedagógica entrar em contato",
      channel: "Notificação Interna",
      isActive: true,
      dispatchesToday: 1,
    },
    {
      id: "rule-5",
      title: "Parabéns & Aniversariantes do Dia",
      trigger: "Às 09:00 da manhã no dia de aniversário do aluno",
      action: "Disparar mensagem festiva com voucher de desconto em masterclasses",
      channel: "WhatsApp",
      isActive: true,
      dispatchesToday: 0,
    },
    {
      id: "rule-6",
      title: "Lembrete de Aula 2h Antes",
      trigger: "2 horas antes do horário de início da aula regular",
      action: "Enviar lembrete simples com horário, sala e professor",
      channel: "WhatsApp",
      isActive: true,
      dispatchesToday: 15,
    },
  ]);

  const handleToggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isActive: !r.isActive } : r))
    );
    pushNotification("info", "Configuração de automação atualizada!");
  };

  const handleTestRule = (rule: AutomationRule) => {
    sendWhatsAppMessage(
      "(11) 99999-9999",
      "Contato Teste",
      `[SIMULAÇÃO AUTOMAÇÃO]: ${rule.title} - ${rule.action}`
    );
    pushNotification("success", `Teste da automação '${rule.title}' executado com sucesso!`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-600" />
            Central de Automações & Regras
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Gatilhos automáticos para WhatsApp, avisos de faltas, réguas de cobrança e alertas de retenção.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 font-bold border border-purple-200 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            6 Automações Inteligentes Ativas
          </span>
        </div>
      </div>

      {/* Rules List */}
      <div className="space-y-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className={`p-5 rounded-2xl border transition-all bg-white shadow-xs ${
              rule.isActive ? "border-slate-200" : "border-slate-200/60 opacity-60 bg-slate-50"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`p-2 rounded-xl text-white shrink-0 ${
                      rule.isActive ? "bg-purple-600" : "bg-slate-400"
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{rule.title}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold">
                      Canal: {rule.channel}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 text-xs text-slate-600 pl-11">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-slate-700">Gatilho:</span>
                    <span>{rule.trigger}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-slate-700">Ação Executada:</span>
                    <span className="text-indigo-600 font-medium">{rule.action}</span>
                  </div>
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <span className="text-[11px] text-slate-400 font-mono">
                  {rule.dispatchesToday} disparos hoje
                </span>

                <button
                  onClick={() => handleTestRule(rule)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3" /> Testar
                </button>

                {/* Switch toggle */}
                <button
                  onClick={() => handleToggleRule(rule.id)}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    rule.isActive ? "bg-emerald-500" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow-xs ${
                      rule.isActive ? "right-0.5" : "left-0.5"
                    }`}
                  ></span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

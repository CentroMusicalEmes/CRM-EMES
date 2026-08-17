import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { CommunicationMessage } from '../types';
import {
  MessageSquare,
  Send,
  CheckCircle2,
  Clock,
  User,
  Phone,
  FileText,
  Sparkles,
  Search,
  CheckCheck,
} from 'lucide-react';

export const WhatsAppHubView: React.FC = () => {
  const { students, leads, messages, sendWhatsAppMessage, settings } = useSchool();

  const [selectedRecipientType, setSelectedRecipientType] = useState<'student' | 'lead' | 'custom'>('student');
  const [selectedRecipientId, setSelectedRecipientId] = useState<string>(students[0]?.id || '');
  const [customPhone, setCustomPhone] = useState('');
  const [customName, setCustomName] = useState('');
  const [messageText, setMessageText] = useState('');

  // Quick Templates
  const templates = [
    {
      title: 'Lembrete de Vencimento de Mensalidade',
      text: (name: string) =>
        `Olá, ${name}! Tudo bem? 🎶 Passando para lembrar que sua mensalidade do Centro Musical EMES vence nos próximos dias. Chave PIX: ${settings.pixKey}. Qualquer dúvida, estamos à disposição!`,
    },
    {
      title: 'Confirmação de Aula Semanal',
      text: (name: string) =>
        `Olá, ${name}! 🎵 Confirmando sua aula de música esta semana no Centro Musical EMES! Traga seu instrumento e materiais. Nos vemos na sala acústica!`,
    },
    {
      title: 'Convite para Aula Experimental Gratuita',
      text: (name: string) =>
        `Olá, ${name}! 🎹 Gostaria de agendar sua aula experimental no Centro Musical EMES? Temos vagas para esta semana com nossos professores especialistas!`,
    },
    {
      title: 'Aviso de Recital de Encerramento',
      text: (name: string) =>
        `Olá, ${name}! 🌟 As inscrições para o Grande Recital Semestral do Centro Musical EMES estão abertas! Fale com seu professor para definir a música de apresentação.`,
    },
  ];

  const handleApplyTemplate = (templateFunc: (n: string) => string) => {
    let name = 'Aluno';
    if (selectedRecipientType === 'student') {
      const st = students.find(s => s.id === selectedRecipientId);
      if (st) name = st.name.split(' ')[0];
    } else if (selectedRecipientType === 'lead') {
      const ld = leads.find(l => l.id === selectedRecipientId);
      if (ld) name = ld.name.split(' ')[0];
    } else if (customName) {
      name = customName;
    }
    setMessageText(templateFunc(name));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    let phone = customPhone;
    let name = customName || 'Contato';

    if (selectedRecipientType === 'student') {
      const st = students.find(s => s.id === selectedRecipientId);
      if (st) {
        phone = st.phone;
        name = st.name;
      }
    } else if (selectedRecipientType === 'lead') {
      const ld = leads.find(l => l.id === selectedRecipientId);
      if (ld) {
        phone = ld.phone;
        name = ld.name;
      }
    }

    sendWhatsAppMessage(phone, name, messageText);
    setMessageText('');
  };

  return (
    <div id="whatsapp-hub-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-600" />
            <span>Central de Comunicação WhatsApp</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Envio de avisos, cobranças amigáveis, confirmações de aula e histórico de mensagens da escola
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Message Composer & Quick Templates */}
        <div className="lg:col-span-2 space-y-5">
          {/* Quick Templates Pills */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
              ⚡ Modelos Rápidos de Mensagem
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {templates.map((tpl, i) => (
                <button
                  key={i}
                  onClick={() => handleApplyTemplate(tpl.text)}
                  className="p-2.5 text-left bg-slate-50 hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 rounded-xl text-xs text-slate-700 hover:text-emerald-950 transition-all font-medium flex items-center justify-between"
                >
                  <span>{tpl.title}</span>
                  <span className="text-[10px] text-emerald-600 font-bold shrink-0 ml-2">Usar →</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form Composer */}
          <form onSubmit={handleSendMessage} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
            <h2 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Escrever Nova Mensagem
            </h2>

            {/* Recipient Type Selector */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedRecipientType('student')}
                className={`py-2 rounded-xl font-bold transition-all ${
                  selectedRecipientType === 'student'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Aluno Matriculado
              </button>
              <button
                type="button"
                onClick={() => setSelectedRecipientType('lead')}
                className={`py-2 rounded-xl font-bold transition-all ${
                  selectedRecipientType === 'lead'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Lead Comercial
              </button>
              <button
                type="button"
                onClick={() => setSelectedRecipientType('custom')}
                className={`py-2 rounded-xl font-bold transition-all ${
                  selectedRecipientType === 'custom'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Número Avulso
              </button>
            </div>

            {/* Recipient Dropdown or Inputs */}
            {selectedRecipientType === 'student' && (
              <div>
                <label className="block text-slate-600 font-medium mb-1">Selecione o Aluno</label>
                <select
                  value={selectedRecipientId}
                  onChange={e => setSelectedRecipientId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg outline-none"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.phone}) — {s.courseName}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedRecipientType === 'lead' && (
              <div>
                <label className="block text-slate-600 font-medium mb-1">Selecione o Lead</label>
                <select
                  value={selectedRecipientId}
                  onChange={e => setSelectedRecipientId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg outline-none"
                >
                  {leads.map(l => (
                    <option key={l.id} value={l.id}>
                      {l.name} ({l.phone}) — {l.instrumentInterest}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedRecipientType === 'custom' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Nome</label>
                  <input
                    type="text"
                    placeholder="Ex: João Silva"
                    value={customName}
                    onChange={e => setCustomName(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Telefone com DDD</label>
                  <input
                    type="text"
                    placeholder="(11) 98888-7777"
                    value={customPhone}
                    onChange={e => setCustomPhone(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
              </div>
            )}

            {/* Message Area */}
            <div>
              <label className="block text-slate-600 font-medium mb-1">Texto da Mensagem</label>
              <textarea
                rows={6}
                required
                placeholder="Digite a mensagem ou selecione um modelo acima..."
                value={messageText}
                onChange={e => setMessageText(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl leading-relaxed outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>

            {/* Submit */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-400">
                Abre o WhatsApp Web / App diretamente com a mensagem pré-formatada.
              </span>

              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-900/20 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Disparar via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right 1 Col: Sent Messages History */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCheck className="w-4 h-4 text-emerald-600" />
                <span>Histórico de Envios</span>
              </h2>
              <span className="text-[10px] text-slate-500">{messages.length} registros</span>
            </div>

            <div className="mt-3 space-y-2.5 overflow-y-auto max-h-[500px]">
              {messages.length === 0 ? (
                <p className="py-8 text-center text-slate-400 text-xs">Nenhum envio registrado ainda.</p>
              ) : (
                messages.map(log => (
                  <div
                    key={log.id}
                    className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1 hover:bg-slate-100/60 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-800">{log.recipientName}</span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(log.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-3 leading-relaxed">{log.text}</p>
                    <div className="flex items-center justify-between pt-1 text-[10px] text-emerald-700 font-medium">
                      <span>{log.recipientPhone}</span>
                      <span>Enviado ✓</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

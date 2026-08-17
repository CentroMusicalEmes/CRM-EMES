import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { Lead, LeadStage } from '../types';
import {
  UserPlus,
  Plus,
  Sparkles,
  Phone,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Trash2,
  X,
  Copy,
  Check,
  Music,
} from 'lucide-react';

export const CrmLeadsView: React.FC = () => {
  const {
    leads,
    addLead,
    updateLeadStage,
    convertLeadToStudent,
    deleteLead,
    callAiLeadResponse,
    sendWhatsAppMessage,
    courses,
    professors,
  } = useSchool();

  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [selectedLeadForAi, setSelectedLeadForAi] = useState<Lead | null>(null);
  const [aiResponseText, setAiResponseText] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  // Add Lead Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [instrument, setInstrument] = useState('Piano & Teclado');
  const [source, setSource] = useState<Lead['source']>('Instagram');
  const [notes, setNotes] = useState('');

  const stages: { key: LeadStage; label: string; color: string }[] = [
    { key: 'new', label: '1. Novo Contato', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { key: 'trial_scheduled', label: '2. Aula Exp. Agendada', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { key: 'trial_completed', label: '3. Aula Realizada', color: 'bg-purple-50 text-purple-700 border-purple-200' },
    { key: 'proposal_sent', label: '4. Proposta Enviada', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    { key: 'won', label: '5. Matriculado (Ganho)', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  ];

  const handleAddLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addLead({
      name,
      phone,
      instrumentInterest: instrument,
      interestCourse: instrument,
      source,
      stage: 'new',
      notes,
    });

    setName('');
    setPhone('');
    setNotes('');
    setShowAddLeadModal(false);
  };

  const handleGenerateAiMessage = async (lead: Lead) => {
    setSelectedLeadForAi(lead);
    setLoadingAi(true);
    try {
      const msg = await callAiLeadResponse(
        lead.name,
        lead.interestCourse || lead.instrumentInterest || 'Música',
        lead.stage,
        lead.notes || 'Gostaria de saber valores e horários'
      );
      setAiResponseText(msg);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSendAiMessageToWhatsApp = () => {
    if (!selectedLeadForAi) return;
    sendWhatsAppMessage(selectedLeadForAi.phone, selectedLeadForAi.name, aiResponseText);
  };

  const handleConvertToStudentClick = (lead: Lead) => {
    const student = convertLeadToStudent(lead);
    if (student) {
      alert(`🎉 Parabéns! ${lead.name} foi matriculado com sucesso no curso ${student.courseName}!`);
    }
  };

  return (
    <div id="crm-leads-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-amber-600" />
            <span>CRM de Captação & Funil de Leads</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Gerenciamento de interessados, agendamento de aulas experimentais e respostas inteligentes com IA
          </p>
        </div>

        <button
          id="btn-open-new-lead-modal"
          onClick={() => setShowAddLeadModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Novo Lead</span>
        </button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {stages.map(col => {
          const stageLeads = leads.filter(l => l.stage === col.key);
          return (
            <div
              key={col.key}
              className="bg-slate-100/70 p-3 rounded-2xl border border-slate-200 flex flex-col min-w-[240px] space-y-3"
            >
              <div className="flex items-center justify-between px-1">
                <span className="font-bold text-xs text-slate-800">{col.label}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                  {stageLeads.length}
                </span>
              </div>

              <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-280px)] pr-1">
                {stageLeads.length === 0 ? (
                  <p className="text-center py-6 text-[11px] text-slate-400 italic">Nenhum lead nesta etapa.</p>
                ) : (
                  stageLeads.map(lead => (
                    <div
                      key={lead.id}
                      className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-xs text-slate-900">{lead.name}</h4>
                          <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <Phone className="w-2.5 h-2.5 text-slate-400" />
                            <span>{lead.phone}</span>
                          </p>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 bg-amber-50 text-amber-900 border border-amber-200 font-semibold rounded">
                          {lead.instrumentInterest || 'Música'}
                        </span>
                      </div>

                      {lead.notes && (
                        <p className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100 line-clamp-2">
                          {lead.notes}
                        </p>
                      )}

                      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100">
                        <span>Origem: {lead.source}</span>
                        {lead.scheduledTrialDate && (
                          <span className="font-semibold text-amber-700">Exp: {lead.scheduledTrialDate}</span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-1.5 pt-1">
                        <button
                          id={`btn-ai-lead-${lead.id}`}
                          onClick={() => handleGenerateAiMessage(lead)}
                          className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 bg-purple-50 hover:bg-purple-100 text-purple-700 font-semibold rounded-lg text-[10px] border border-purple-200 transition-colors"
                          title="Gerar resposta com IA"
                        >
                          <Sparkles className="w-3 h-3 text-purple-600" />
                          <span>Resposta IA</span>
                        </button>

                        {lead.stage !== 'won' ? (
                          <button
                            id={`btn-convert-lead-${lead.id}`}
                            onClick={() => handleConvertToStudentClick(lead)}
                            className="flex items-center justify-center gap-1 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-[10px] shadow-sm transition-all"
                            title="Matricular Lead como Aluno Ativo"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Matricular</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-emerald-700 font-bold px-2 py-1 bg-emerald-100 rounded-lg">
                            ✓ Aluno
                          </span>
                        )}
                      </div>

                      {/* Stage Mover Selector */}
                      <div className="pt-1">
                        <select
                          value={lead.stage}
                          onChange={e => updateLeadStage(lead.id, e.target.value as LeadStage)}
                          className="w-full text-[10px] py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-slate-600 outline-none"
                        >
                          <option value="new">Mover: 1. Novo Contato</option>
                          <option value="trial_scheduled">Mover: 2. Exp. Agendada</option>
                          <option value="trial_completed">Mover: 3. Exp. Realizada</option>
                          <option value="proposal_sent">Mover: 4. Proposta</option>
                          <option value="won">Mover: 5. Ganho</option>
                          <option value="lost">Mover: Perdido</option>
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Message Modal */}
      {selectedLeadForAi && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-purple-50">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <div>
                  <h3 className="font-bold text-sm text-purple-950">Resposta IA para {selectedLeadForAi.name}</h3>
                  <p className="text-xs text-purple-700">Texto persuasivo e acolhedor gerado para WhatsApp</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedLeadForAi(null)}
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {loadingAi ? (
                <div className="py-12 text-center text-slate-400 space-y-2">
                  <Sparkles className="w-8 h-8 mx-auto text-purple-500 animate-spin" />
                  <p className="font-semibold text-slate-600">Escrevendo mensagem personalizada com IA...</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <textarea
                    rows={7}
                    value={aiResponseText}
                    onChange={e => setAiResponseText(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl leading-relaxed text-slate-800 outline-none focus:border-purple-400 focus:bg-white"
                  />
                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(aiResponseText);
                        setCopiedText(true);
                        setTimeout(() => setCopiedText(false), 2000);
                      }}
                      className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-medium"
                    >
                      {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedText ? 'Copiado!' : 'Copiar Texto'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <button
                onClick={() => setSelectedLeadForAi(null)}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200/50 rounded-lg"
              >
                Fechar
              </button>

              <button
                onClick={handleSendAiMessageToWhatsApp}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg shadow-sm transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Enviar pelo WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Lead Modal */}
      {showAddLeadModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 p-6 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-slate-900">Novo Lead / Interessado</h3>
            <form onSubmit={handleAddLeadSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Nome do Interessado *</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Amanda Ferreira"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">WhatsApp / Telefone *</label>
                <input
                  required
                  type="text"
                  placeholder="(11) 99999-8888"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Instrumento / Curso</label>
                  <select
                    value={instrument}
                    onChange={e => setInstrument(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">Origem do Contato</label>
                  <select
                    value={source}
                    onChange={e => setSource(e.target.value as any)}
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="Google">Google</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Indicação">Indicação</option>
                    <option value="Fachada">Fachada / Recepção</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Observações / Dúvida</label>
                <textarea
                  rows={2}
                  placeholder="Disponibilidade de horários, se já toca algo..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-lg"
                >
                  Salvar Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { Student, StudentStatus } from '../types';
import {
  X,
  Music,
  User,
  Phone,
  Mail,
  Calendar,
  Sparkles,
  Receipt,
  MessageCircle,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Edit2,
  Trash2,
} from 'lucide-react';

interface StudentDetailModalProps {
  student: Student;
  onClose: () => void;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({ student, onClose }) => {
  const {
    monthlyFees,
    markFeeAsPaid,
    setSelectedReceiptFee,
    sendWhatsAppMessage,
    updateStudent,
    deleteStudent,
    callAiStudentSummary,
    callAiPedagogicalPlan,
  } = useSchool();

  const [activeSubTab, setActiveSubTab] = useState<'info' | 'pedagogical' | 'financial' | 'attendance'>('info');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiPlanOutput, setAiPlanOutput] = useState(student.pedagogicalPlan || '');
  const [isEditing, setIsEditing] = useState(false);

  // Editable fields
  const [status, setStatus] = useState<StudentStatus>(student.status);
  const [notes, setNotes] = useState(student.notes || '');
  const [timeSlot, setTimeSlot] = useState(student.timeSlot);

  // Student specific monthly fees
  const studentFees = monthlyFees.filter(f => f.studentId === student.id);

  const handleSaveEdits = () => {
    updateStudent(student.id, {
      status,
      notes,
      timeSlot,
      pedagogicalPlan: aiPlanOutput || student.pedagogicalPlan,
    });
    setIsEditing(false);
  };

  const handleGenerateAiPlan = async () => {
    setAiGenerating(true);
    try {
      const plan = await callAiPedagogicalPlan(
        student.name,
        student.instrument,
        student.level,
        student.preferredGenres?.join(', ') || 'Variado',
        student.musicalGoals || 'Desenvolvimento instrumental e expressividade'
      );
      setAiPlanOutput(plan);
      updateStudent(student.id, { pedagogicalPlan: plan });
    } catch (e) {
      console.error(e);
    } finally {
      setAiGenerating(false);
    }
  };

  const handleSendCustomWhatsApp = () => {
    const text = `Olá, ${student.name}! 🎶 Como estão seus estudos de ${student.instrument} esta semana? Qualquer dúvida com os exercícios da aula, nos avise! Centro Musical EMES.`;
    sendWhatsAppMessage(student.phone, student.name, text, student.id);
  };

  return (
    <div id="student-detail-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Header Profile Banner */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center font-black text-slate-950 text-xl shadow-lg ring-2 ring-white/20">
                {student.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-white">{student.name}</h2>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      student.status === 'active'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : student.status === 'defaulting'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {student.status === 'active' ? 'Ativo' : student.status === 'defaulting' ? 'Inadimplente' : 'Trancado'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 flex items-center gap-2 mt-1">
                  <span className="text-amber-400 font-semibold">{student.courseName} ({student.instrument})</span>
                  <span>•</span>
                  <span>{student.level}</span>
                  <span>•</span>
                  <span>{student.professorName}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-whatsapp-student-direct"
                onClick={handleSendCustomWhatsApp}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 gap-2 pt-2">
          <button
            onClick={() => setActiveSubTab('info')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors ${
              activeSubTab === 'info'
                ? 'border-amber-500 text-amber-600 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Ficha & Contatos
          </button>
          <button
            onClick={() => setActiveSubTab('pedagogical')}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border-b-2 transition-colors ${
              activeSubTab === 'pedagogical'
                ? 'border-purple-500 text-purple-600 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            <span>Pedagógico & IA</span>
          </button>
          <button
            onClick={() => setActiveSubTab('financial')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors ${
              activeSubTab === 'financial'
                ? 'border-amber-500 text-amber-600 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Mensalidades & Recibos ({studentFees.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700 flex-1">
          {activeSubTab === 'info' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2 text-slate-500">
                    Contatos & Documentos
                  </h4>
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>Telefone: <strong>{student.phone}</strong></span>
                  </p>
                  {student.email && (
                    <p className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>E-mail: <strong>{student.email}</strong></span>
                    </p>
                  )}
                  {student.document && (
                    <p className="flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      <span>CPF: <strong>{student.document}</strong></span>
                    </p>
                  )}
                  {student.responsibleName && (
                    <div className="pt-2 border-t border-slate-200 mt-2">
                      <p className="font-semibold text-slate-800">Responsável: {student.responsibleName}</p>
                      <p className="text-slate-500">Contato: {student.responsiblePhone || 'Mesmo do aluno'}</p>
                    </div>
                  )}
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2 text-slate-500">
                    Grade & Matrícula
                  </h4>
                  <p className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Dia de Aula: <strong>{student.dayOfWeek}</strong></span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Horário: <strong>{student.timeSlot}</strong></span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Receipt className="w-3.5 h-3.5 text-slate-400" />
                    <span>Mensalidade: <strong>R$ {student.monthlyFee.toFixed(2)}</strong> (Venc: dia {student.dueDay})</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Frequência Histórica: <strong>{student.attendanceRate || 100}%</strong></span>
                  </p>
                </div>
              </div>

              {/* Status & Edit Form */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900">Configurações & Anotações</h4>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-1 text-xs text-amber-600 font-semibold hover:underline"
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Editar</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleSaveEdits}
                      className="px-3 py-1 bg-amber-400 text-slate-950 font-bold rounded-lg text-xs hover:bg-amber-500"
                    >
                      Salvar Alterações
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">Status da Matrícula</label>
                      <select
                        value={status}
                        onChange={e => setStatus(e.target.value as StudentStatus)}
                        className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                      >
                        <option value="active">Ativo</option>
                        <option value="defaulting">Inadimplente</option>
                        <option value="paused">Trancado / Pausado</option>
                        <option value="inactive">Encerrado</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">Horário da Aula</label>
                      <input
                        type="text"
                        value={timeSlot}
                        onChange={e => setTimeSlot(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-slate-600 font-medium mb-1">Anotações do Aluno</label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-slate-600 italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {student.notes || 'Nenhuma anotação cadastrada para este aluno.'}
                  </p>
                )}
              </div>
            </div>
          )}

          {activeSubTab === 'pedagogical' && (
            <div className="space-y-4">
              <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-purple-900 text-xs flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span>Plano Pedagógico com IA Gemini</span>
                  </h4>
                  <p className="text-[11px] text-purple-700 mt-0.5">
                    Cronograma de 8 semanas com exercícios, técnicas e repertório personalizado
                  </p>
                </div>
                <button
                  id="btn-generate-ai-pedagogical"
                  disabled={aiGenerating}
                  onClick={handleGenerateAiPlan}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-semibold text-xs shadow transition-all disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{aiGenerating ? 'Gerando...' : 'Gerar Novo Plano'}</span>
                </button>
              </div>

              {student.musicalGoals && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <p className="font-semibold text-slate-800">Metas do Aluno:</p>
                  <p className="text-slate-600">{student.musicalGoals}</p>
                </div>
              )}

              {student.currentRepertoire && student.currentRepertoire.length > 0 && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <p className="font-semibold text-slate-800 mb-1">Repertório em Estudo:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {student.currentRepertoire.map((song, i) => (
                      <span key={i} className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 rounded-md text-[11px]">
                        🎵 {song}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <h5 className="font-bold text-slate-900">Conteúdo do Plano Pedagógico:</h5>
                {aiPlanOutput ? (
                  <div className="prose prose-sm text-xs leading-relaxed text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200 whitespace-pre-wrap font-sans">
                    {aiPlanOutput}
                  </div>
                ) : (
                  <div className="text-center py-6 text-slate-400">
                    <Music className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p>Nenhum plano pedagógico gerado ainda.</p>
                    <p className="text-[11px]">Clique no botão acima para gerar com a IA.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeSubTab === 'financial' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900">Histórico de Mensalidades</h4>
                <span className="text-xs text-slate-500">Valor padrão: R$ {student.monthlyFee.toFixed(2)}</span>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
                {studentFees.length === 0 ? (
                  <p className="p-4 text-center text-slate-400 text-xs">Nenhuma mensalidade registrada.</p>
                ) : (
                  studentFees.map(fee => (
                    <div key={fee.id} className="p-3 bg-white flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800 text-xs">Ref: {fee.monthReference}</span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              fee.status === 'paid'
                                ? 'bg-emerald-100 text-emerald-800'
                                : fee.status === 'overdue'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {fee.status === 'paid' ? 'Pago' : fee.status === 'overdue' ? 'Vencido' : 'Pendente'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Vencimento: {new Date(fee.dueDate).toLocaleDateString('pt-BR')} • Valor: R$ {fee.finalAmount.toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {fee.status === 'paid' ? (
                          <button
                            id={`btn-open-receipt-${fee.id}`}
                            onClick={() => setSelectedReceiptFee(fee)}
                            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                          >
                            <Receipt className="w-3.5 h-3.5 text-slate-500" />
                            <span>Ver Recibo</span>
                          </button>
                        ) : (
                          <button
                            id={`btn-pay-fee-${fee.id}`}
                            onClick={() => markFeeAsPaid(fee.id, 'PIX')}
                            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Dar Baixa (PIX)</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            onClick={() => {
              if (confirm(`Deseja realmente remover o aluno ${student.name}?`)) {
                deleteStudent(student.id);
                onClose();
              }
            }}
            className="flex items-center gap-1 text-xs text-rose-600 hover:text-rose-800 font-medium"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Excluir Aluno</span>
          </button>
          
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

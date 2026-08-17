import React from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  Users,
  CircleDollarSign,
  CalendarCheck,
  TrendingUp,
  Clock,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ArrowUpRight,
  Music,
  UserPlus,
  MessageSquare,
  Award,
} from 'lucide-react';

interface DashboardViewProps {
  onOpenNewStudent: () => void;
  onOpenNewLead: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenNewStudent,
  onOpenNewLead,
}) => {
  const {
    students,
    professors,
    courses,
    schedules,
    monthlyFees,
    transactions,
    leads,
    setActiveTab,
    setSelectedStudent,
    updateScheduleStatus,
    setSelectedReceiptFee,
  } = useSchool();

  // Metrics
  const activeStudents = students.filter(s => s.status === 'active');
  const defaultingStudents = students.filter(s => s.status === 'defaulting');
  const totalRevenueThisMonth = transactions
    .filter(t => t.type === 'income' && t.status === 'paid')
    .reduce((acc, t) => acc + t.amount, 0);
  
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayLessons = schedules.filter(s => s.date === todayStr || s.dayOfWeek === 'Segunda'); // Display current day's active lessons
  const pendingFees = monthlyFees.filter(f => f.status === 'pending' || f.status === 'overdue');
  const recentLeads = leads.slice(0, 4);

  return (
    <div id="dashboard-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Banner / Welcome */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white rounded-2xl p-6 shadow-xl border border-slate-700/60 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                Centro Musical EMES • Vila Madalena
              </span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              Painel de Gestão Musical
            </h1>
            <p className="text-xs text-slate-300 max-w-xl">
              Controle unificado de matrículas, grade semanal de salas acústicas, fluxo de caixa e captação de novos alunos de música.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              id="dash-btn-ai-assistant"
              onClick={() => setActiveTab('ai-assistant')}
              className="flex items-center gap-2 px-4 py-2.5 bg-purple-600/90 hover:bg-purple-600 text-white text-xs font-semibold rounded-xl shadow-lg shadow-purple-900/30 transition-all border border-purple-400/30"
            >
              <Sparkles className="w-4 h-4 text-purple-200" />
              <span>Assistente IA Pedagógico</span>
            </button>

            <button
              id="dash-btn-new-student"
              onClick={onOpenNewStudent}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-bold rounded-xl shadow-lg shadow-amber-400/20 transition-all"
            >
              <Users className="w-4 h-4" />
              <span>+ Matricular Aluno</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Active Students */}
        <div
          onClick={() => setActiveTab('students')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Alunos Ativos</span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{activeStudents.length}</span>
            <span className="text-xs text-slate-400 font-medium">de {students.length} matriculados</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Taxa de Retenção de 94.2%</span>
          </div>
        </div>

        {/* Monthly Revenue */}
        <div
          onClick={() => setActiveTab('financial')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Receita Recebida</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <CircleDollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">
              R$ {totalRevenueThisMonth.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium">
            <span>Mensalidades + Matrículas</span>
          </div>
        </div>

        {/* Today's Lessons */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Aulas Hoje / Grade</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{todayLessons.length}</span>
            <span className="text-xs text-slate-400 font-medium">aulas programadas</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-amber-600 font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>4 Salas em Operação</span>
          </div>
        </div>

        {/* Leads in Pipeline */}
        <div
          onClick={() => setActiveTab('crm')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Leads & Captação</span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <UserPlus className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{leads.length}</span>
            <span className="text-xs text-slate-400 font-medium">no funil comercial</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-purple-600 font-medium">
            <span>{leads.filter(l => l.stage === 'trial_scheduled').length} experimentais agendadas</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Today's Schedule & Financial Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Aulas do Dia & Chamada Rápida */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Music className="w-4 h-4 text-amber-600" />
                <span>Grade de Aulas do Dia (Controle de Presença)</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Marque a presença com 1 clique para atualizar o histórico pedagógico do aluno
              </p>
            </div>
            <button
              onClick={() => setActiveTab('schedule')}
              className="text-xs text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-1"
            >
              <span>Ver Grade Completa</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 overflow-hidden">
            {todayLessons.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">Nenhuma aula na grade de hoje.</p>
            ) : (
              todayLessons.map(lesson => {
                const student = students.find(s => s.id === lesson.studentId);
                return (
                  <div
                    key={lesson.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 px-2 rounded-xl transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-100/70 border border-amber-200 text-amber-800 flex items-center justify-center font-bold text-xs shrink-0">
                        {lesson.startTime}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              if (student) setSelectedStudent(student);
                            }}
                            className="font-bold text-xs text-slate-900 hover:text-amber-600 transition-colors text-left"
                          >
                            {lesson.studentName}
                          </button>
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                            {lesson.instrument}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {lesson.professorName} • <span className="text-slate-700 font-medium">{lesson.roomName}</span>
                        </p>
                        {lesson.lessonNotes && (
                          <p className="text-[10px] text-amber-700 italic mt-0.5">
                            📝 {lesson.lessonNotes}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Attendance Action buttons */}
                    <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                      <button
                        id={`btn-presence-${lesson.id}`}
                        onClick={() => updateScheduleStatus(lesson.id, 'present')}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all flex items-center gap-1 ${
                          lesson.status === 'present'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{lesson.status === 'present' ? 'Presente ✓' : 'Presente'}</span>
                      </button>

                      <button
                        onClick={() => updateScheduleStatus(lesson.id, 'absent_justified')}
                        className={`px-2 py-1 text-[11px] font-medium rounded-lg transition-all ${
                          lesson.status === 'absent_justified'
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                        title="Falta Justificada"
                      >
                        Justificada
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right 1 Col: Alertas Financeiros & Leads Quentes */}
        <div className="space-y-6">
          {/* Inadimplência & Mensalidades Pendentes */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                <span>Radar de Mensalidades</span>
              </h3>
              <button
                onClick={() => setActiveTab('financial')}
                className="text-[11px] text-amber-600 font-semibold hover:underline"
              >
                Gerenciar
              </button>
            </div>

            <div className="space-y-2">
              {pendingFees.slice(0, 3).map(fee => (
                <div
                  key={fee.id}
                  className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-xs text-slate-800">{fee.studentName}</p>
                    <p className="text-[10px] text-slate-500">
                      Ref: {fee.monthReference} • Venc: {new Date(fee.dueDate).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-xs text-slate-900">R$ {fee.finalAmount.toFixed(2)}</span>
                    <span
                      className={`block text-[9px] font-bold uppercase ${
                        fee.status === 'overdue' ? 'text-rose-600' : 'text-amber-600'
                      }`}
                    >
                      {fee.status === 'overdue' ? 'Vencido' : 'Pendente'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Novos Contatos / Leads */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <UserPlus className="w-3.5 h-3.5 text-blue-500" />
                <span>Leads Recentes</span>
              </h3>
              <button
                onClick={onOpenNewLead}
                className="text-[11px] text-blue-600 font-semibold hover:underline"
              >
                + Adicionar
              </button>
            </div>

            <div className="space-y-2">
              {recentLeads.map(lead => (
                <div
                  key={lead.id}
                  onClick={() => setActiveTab('crm')}
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-100 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{lead.name}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-800 font-semibold rounded-full">
                      {lead.instrumentInterest || 'Música'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                    {lead.notes || 'Interesse em agendar aula experimental'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

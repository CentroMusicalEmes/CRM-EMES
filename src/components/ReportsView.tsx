import React from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  BarChart3,
  TrendingUp,
  Users,
  Music,
  CircleDollarSign,
  PieChart,
  Calendar,
  Building,
  CheckCircle2,
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { students, courses, professors, rooms, monthlyFees, transactions } = useSchool();

  // Metric Computations
  const activeStudents = students.filter(s => s.status === 'active');
  const defaultingCount = students.filter(s => s.status === 'defaulting').length;
  const defaultRate = students.length > 0 ? ((defaultingCount / students.length) * 100).toFixed(1) : '0';

  // Group students by course
  const courseCounts: { [name: string]: number } = {};
  students.forEach(s => {
    courseCounts[s.courseName] = (courseCounts[s.courseName] || 0) + 1;
  });

  // Group students by level
  const levelCounts: { [lvl: string]: number } = {};
  students.forEach(s => {
    levelCounts[s.level] = (levelCounts[s.level] || 0) + 1;
  });

  // Financial summary
  const totalRevenue = transactions
    .filter(t => t.type === 'income' && t.status === 'paid')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense' && t.status === 'paid')
    .reduce((acc, t) => acc + t.amount, 0);

  const profitMargin = totalRevenue > 0 ? (((totalRevenue - totalExpense) / totalRevenue) * 100).toFixed(1) : '0';

  return (
    <div id="reports-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-amber-600" />
          <span>Relatórios & Inteligência de Gestão</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Estatísticas pedagógicas, distribuição de alunos por instrumento, ocupação e indicadores financeiros
        </p>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase">Alunos Ativos / Retenção</span>
          <p className="text-2xl font-black text-slate-900 mt-2">{activeStudents.length} alunos</p>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">94.2% Taxa de Fidelização</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase">Índice de Inadimplência</span>
          <p className="text-2xl font-black text-rose-600 mt-2">{defaultRate}%</p>
          <p className="text-[11px] text-slate-500 font-medium mt-1">{defaultingCount} mensalidades atrasadas</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase">Faturamento Acumulado</span>
          <p className="text-2xl font-black text-emerald-600 mt-2">
            R$ {totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-[11px] text-slate-500 font-medium mt-1">Margem operacional: {profitMargin}%</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase">Salas & Ocupação</span>
          <p className="text-2xl font-black text-slate-900 mt-2">{rooms.length} Salas</p>
          <p className="text-[11px] text-amber-600 font-medium mt-1">Média de 78% de ocupação diária</p>
        </div>
      </div>

      {/* Distribution Grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Distribution by Course/Instrument */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
          <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Music className="w-4 h-4 text-amber-600" />
            <span>Alunos por Curso / Modalidade</span>
          </h3>

          <div className="space-y-3">
            {Object.entries(courseCounts).map(([courseName, count]) => {
              const pct = Math.round((count / students.length) * 100);
              return (
                <div key={courseName} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>{courseName}</span>
                    <span>{count} alunos ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Distribution by Level */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
          <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span>Distribuição por Nível Pedagógico</span>
          </h3>

          <div className="space-y-3">
            {Object.entries(levelCounts).map(([levelName, count]) => {
              const pct = Math.round((count / students.length) * 100);
              return (
                <div key={levelName} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>{levelName}</span>
                    <span>{count} alunos ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

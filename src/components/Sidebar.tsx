import React from 'react';
import { useSchool } from '../context/SchoolContext';
import { MenuTab } from '../types';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Music,
  CalendarDays,
  CircleDollarSign,
  UserPlus,
  MessageSquare,
  Sparkles,
  Settings,
  Flame,
  Award,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, students, leads, monthlyFees, schedules } = useSchool();

  // Badge calculations
  const overdueFeesCount = monthlyFees.filter(f => f.status === 'overdue').length;
  const newLeadsCount = leads.filter(l => l.stage === 'new' || l.stage === 'trial_scheduled').length;
  const todayStr = new Date().toISOString().slice(0, 10);
  const todaySchedulesCount = schedules.filter(s => s.date === todayStr).length;

  const navItems: {
    id: MenuTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number | string;
    badgeColor?: string;
  }[] = [
    {
      id: 'dashboard',
      label: 'Painel Principal',
      icon: LayoutDashboard,
    },
    {
      id: 'students',
      label: 'Alunos & Matrículas',
      icon: Users,
      badge: students.length,
      badgeColor: 'bg-slate-700 text-slate-200',
    },
    {
      id: 'professors',
      label: 'Professores / Docentes',
      icon: GraduationCap,
    },
    {
      id: 'courses',
      label: 'Cursos & Modalidades',
      icon: Music,
    },
    {
      id: 'schedule',
      label: 'Agenda & Grade de Aulas',
      icon: CalendarDays,
      badge: todaySchedulesCount > 0 ? todaySchedulesCount : undefined,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
    },
    {
      id: 'financial',
      label: 'Financeiro & Mensalidades',
      icon: CircleDollarSign,
      badge: overdueFeesCount > 0 ? `${overdueFeesCount} pend.` : undefined,
      badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    },
    {
      id: 'crm',
      label: 'CRM de Leads & Captação',
      icon: UserPlus,
      badge: newLeadsCount > 0 ? newLeadsCount : undefined,
      badgeColor: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    },
    {
      id: 'whatsapp',
      label: 'Comunicação WhatsApp',
      icon: MessageSquare,
    },
    {
      id: 'ai-assistant',
      label: 'Inteligência Artificial EMES',
      icon: Sparkles,
      badge: 'IA',
      badgeColor: 'bg-purple-500/20 text-purple-300 border border-purple-500/40',
    },
    {
      id: 'settings',
      label: 'Configurações da Escola',
      icon: Settings,
    },
  ];

  return (
    <aside id="app-sidebar" className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0 h-screen select-none">
      {/* Brand Header */}
      <div>
        <div className="p-5 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-900/30 ring-1 ring-amber-400/40">
            <Music className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base tracking-tight text-white">EMES</span>
              <span className="text-xs px-1.5 py-0.5 rounded font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30">Música</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Centro Musical Integrado</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-190px)]">
          <div className="px-3 py-1.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            Gestão Escolar
          </div>
          {navItems.map(item => {
            const Icon = item.icon;
            // Support tab aliases
            const isActive =
              activeTab === item.id ||
              (item.id === 'professors' && activeTab === 'professores') ||
              (item.id === 'schedule' && activeTab === 'agenda') ||
              (item.id === 'financial' && activeTab === 'financeiro') ||
              (item.id === 'crm' && activeTab === 'leads') ||
              (item.id === 'ai-assistant' && activeTab === 'automations');

            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-slate-950' : 'text-slate-400 group-hover:text-amber-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      isActive
                        ? 'bg-slate-950 text-amber-400'
                        : item.badgeColor || 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info Box */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/50">
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Award className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Vila Madalena, SP</p>
              <p className="text-[10px] text-emerald-400 flex items-center gap-1 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Escola em Funcionamento
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

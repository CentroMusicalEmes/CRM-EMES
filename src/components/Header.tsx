import React from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  Search,
  Plus,
  Calendar,
  Sparkles,
  PhoneCall,
  CircleDollarSign,
  UserPlus,
  Music,
} from 'lucide-react';

interface HeaderProps {
  onOpenNewStudent: () => void;
  onOpenNewLead: () => void;
  onOpenNewSchedule?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenNewStudent,
  onOpenNewLead,
  onOpenNewSchedule,
}) => {
  const { searchTerm, setSearchTerm, settings, setActiveTab } = useSchool();

  return (
    <header id="app-header" className="h-16 border-b border-slate-200 bg-white/90 backdrop-blur px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Search & School Name */}
      <div className="flex items-center gap-6 flex-1 max-w-xl">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="global-search-input"
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Buscar aluno, professor, instrumento, lead ou comprovante..."
            className="w-full pl-10 pr-4 py-2 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs text-slate-900 placeholder:text-slate-400 rounded-lg border border-transparent focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Quick Action Hub */}
      <div className="flex items-center gap-2.5">
        <button
          id="header-btn-quick-ai"
          onClick={() => setActiveTab('ai-assistant')}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors"
          title="Abrir Assistente Pedagógico IA"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span className="hidden sm:inline">Assistente IA</span>
        </button>

        <button
          id="header-btn-new-lead"
          onClick={onOpenNewLead}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
        >
          <UserPlus className="w-3.5 h-3.5 text-blue-600" />
          <span className="hidden sm:inline">+ Novo Lead</span>
        </button>

        {onOpenNewSchedule && (
          <button
            id="header-btn-new-schedule"
            onClick={onOpenNewSchedule}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-emerald-600" />
            <span className="hidden sm:inline">+ Agendar Aula</span>
          </button>
        )}

        <button
          id="header-btn-new-student"
          onClick={onOpenNewStudent}
          className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-500 shadow-sm shadow-amber-500/20 rounded-lg transition-all"
        >
          <Plus className="w-4 h-4 text-slate-950" />
          <span>Matricular Aluno</span>
        </button>
      </div>
    </header>
  );
};

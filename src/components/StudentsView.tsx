import React, { useState, useMemo } from 'react';
import { useSchool } from '../context/SchoolContext';
import { Student, StudentStatus } from '../types';
import {
  Users,
  Search,
  Filter,
  Plus,
  Phone,
  MessageCircle,
  Sparkles,
  ChevronRight,
  Music,
  Calendar,
  Clock,
  Award,
} from 'lucide-react';

interface StudentsViewProps {
  onOpenNewStudent: () => void;
}

export const StudentsView: React.FC<StudentsViewProps> = ({ onOpenNewStudent }) => {
  const { students, setSelectedStudent, searchTerm, setSearchTerm, courses, professors, sendWhatsAppMessage } = useSchool();
  const [filterCourse, setFilterCourse] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterProfessor, setFilterProfessor] = useState<string>('all');

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.instrument.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.phone.includes(searchTerm) ||
        student.email?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchCourse = filterCourse === 'all' || student.courseId === filterCourse;
      const matchStatus = filterStatus === 'all' || student.status === filterStatus;
      const matchProf = filterProfessor === 'all' || student.professorId === filterProfessor;

      return matchSearch && matchCourse && matchStatus && matchProf;
    });
  }, [students, searchTerm, filterCourse, filterStatus, filterProfessor]);

  const handleQuickWhatsApp = (e: React.MouseEvent, student: Student) => {
    e.stopPropagation();
    const text = `Olá, ${student.name}! 🎶 Passando para confirmar nossa próxima aula de ${student.instrument} no Centro Musical EMES!`;
    sendWhatsAppMessage(student.phone, student.name, text, student.id);
  };

  return (
    <div id="students-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-600" />
            <span>Alunos & Matrículas</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Gerenciamento completo dos {students.length} alunos matriculados no Centro Musical EMES
          </p>
        </div>

        <button
          id="btn-matricula-student-view"
          onClick={onOpenNewStudent}
          className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Nova Matrícula</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          {/* Filter Course */}
          <select
            value={filterCourse}
            onChange={e => setFilterCourse(e.target.value)}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-none focus:border-amber-500"
          >
            <option value="all">Todos os Cursos ({courses.length})</option>
            {courses.map(c => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Filter Status */}
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-none focus:border-amber-500"
          >
            <option value="all">Todos os Status</option>
            <option value="active">Ativos</option>
            <option value="defaulting">Inadimplentes</option>
            <option value="paused">Trancados / Pausados</option>
          </select>

          {/* Filter Professor */}
          <select
            value={filterProfessor}
            onChange={e => setFilterProfessor(e.target.value)}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-none focus:border-amber-500"
          >
            <option value="all">Todos os Professores</option>
            {professors.map(p => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-slate-500 font-medium">
          Exibindo <strong>{filteredStudents.length}</strong> de {students.length} alunos
        </span>
      </div>

      {/* Students Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStudents.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-slate-200 text-slate-400">
            <Users className="w-12 h-12 mx-auto mb-3 text-slate-300" />
            <p className="font-semibold text-slate-600">Nenhum aluno encontrado com os filtros atuais.</p>
            <p className="text-xs mt-1">Tente ajustar a busca ou cadastrar um novo aluno.</p>
          </div>
        ) : (
          filteredStudents.map(student => (
            <div
              key={student.id}
              onClick={() => setSelectedStudent(student)}
              className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-black text-base flex items-center justify-center shadow-sm">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
                        {student.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">{student.courseName}</p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      student.status === 'active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : student.status === 'defaulting'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {student.status === 'active' ? 'Ativo' : student.status === 'defaulting' ? 'Inadimplente' : 'Trancado'}
                  </span>
                </div>

                {/* Details badge grid */}
                <div className="mt-4 space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Instrumento & Nível:</span>
                    <span className="font-semibold text-slate-800">{student.instrument} ({student.level})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Professor:</span>
                    <span className="font-medium text-slate-700">{student.professorName.split(' ')[1] || student.professorName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Aula Semanal:</span>
                    <span className="font-medium text-slate-700">{student.dayOfWeek} às {student.timeSlot}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                    <span className="text-slate-400">Mensalidade:</span>
                    <span className="font-bold text-slate-900">R$ {student.monthlyFee.toFixed(2)} (dia {student.dueDay})</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={e => handleQuickWhatsApp(e, student)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 rounded-lg border border-emerald-200 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>

                <span className="flex items-center gap-1 text-xs text-amber-600 font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Ver Detalhes</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

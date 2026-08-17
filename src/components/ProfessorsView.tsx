import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { Professor, WeekDay } from '../types';
import {
  GraduationCap,
  Plus,
  Phone,
  Mail,
  Music,
  DollarSign,
  Calendar,
  Users,
  X,
  Award,
} from 'lucide-react';

export const ProfessorsView: React.FC = () => {
  const { professors, students, addProfessor, updateProfessor, deleteProfessor, setSelectedStudent } = useSchool();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProfForStudents, setSelectedProfForStudents] = useState<Professor | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [instrumentsInput, setInstrumentsInput] = useState('');
  const [hourlyRate, setHourlyRate] = useState(65);
  const [commission, setCommission] = useState(55);
  const [bio, setBio] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const instruments = instrumentsInput.split(',').map(s => s.trim()).filter(Boolean);

    addProfessor({
      name,
      email,
      phone,
      instruments: instruments.length > 0 ? instruments : ['Piano', 'Violão'],
      bio,
      hourlyRate: Number(hourlyRate) || 60,
      commissionPercentage: Number(commission) || 50,
      availableDays: ['Segunda', 'Quarta', 'Sexta'],
      status: 'active',
      color: '#0284c7',
    });

    setName('');
    setEmail('');
    setPhone('');
    setInstrumentsInput('');
    setBio('');
    setShowAddModal(false);
  };

  return (
    <div id="professors-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-amber-600" />
            <span>Corpo Docente / Professores</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Gestão de instrutores, especialidades musicais, grade de disponibilidade e repasse de honorários
          </p>
        </div>

        <button
          id="btn-add-professor"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Cadastrar Professor</span>
        </button>
      </div>

      {/* Grid of Professors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {professors.map(prof => {
          const profStudents = students.filter(s => s.professorId === prof.id);
          const totalMonthlyVolume = profStudents.reduce((acc, s) => acc + s.monthlyFee, 0);
          const estimatedRepasse = (totalMonthlyVolume * (prof.commissionPercentage || 50)) / 100;

          return (
            <div
              key={prof.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Profile Header */}
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-400 font-bold text-lg flex items-center justify-center shadow-sm shrink-0 border border-slate-800">
                    {prof.name.split(' ')[1]?.charAt(0) || prof.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{prof.name}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{prof.phone}</span>
                    </p>
                  </div>
                </div>

                {/* Instruments Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {prof.instruments.map((inst, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-amber-50 text-amber-900 border border-amber-200/60 rounded-md text-[10px] font-semibold"
                    >
                      🎵 {inst}
                    </span>
                  ))}
                </div>

                {/* Bio snippet */}
                {prof.bio && (
                  <p className="mt-3 text-xs text-slate-600 line-clamp-2 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    {prof.bio}
                  </p>
                )}

                {/* Metrics Bar */}
                <div className="mt-4 grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Alunos Ativos</span>
                    <button
                      onClick={() => setSelectedProfForStudents(prof)}
                      className="font-bold text-slate-900 hover:text-amber-600 flex items-center gap-1 mt-0.5"
                    >
                      <Users className="w-3.5 h-3.5 text-blue-600" />
                      <span>{profStudents.length} alunos</span>
                    </button>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Comissão / Hora</span>
                    <p className="font-bold text-slate-900 mt-0.5">
                      {prof.commissionPercentage}% (R$ {prof.hourlyRate}/h)
                    </p>
                  </div>
                </div>
              </div>

              {/* Repasse Estimado */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase">Repasse Mensal Estimado:</span>
                  <p className="text-xs font-black text-emerald-700">
                    R$ {estimatedRepasse.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedProfForStudents(prof)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Ver Grade & Alunos
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: View Students of Professor */}
      {selectedProfForStudents && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Alunos de {selectedProfForStudents.name}</h3>
                <p className="text-xs text-slate-500">Grade de horários dos alunos matriculados com este docente</p>
              </div>
              <button
                onClick={() => setSelectedProfForStudents(null)}
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-3">
              {students.filter(s => s.professorId === selectedProfForStudents.id).length === 0 ? (
                <p className="text-center py-6 text-xs text-slate-400">Nenhum aluno atribuído a este professor.</p>
              ) : (
                students
                  .filter(s => s.professorId === selectedProfForStudents.id)
                  .map(s => (
                    <div
                      key={s.id}
                      onClick={() => {
                        setSelectedProfForStudents(null);
                        setSelectedStudent(s);
                      }}
                      className="p-3 bg-slate-50 hover:bg-amber-50/50 border border-slate-200 rounded-xl flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div>
                        <p className="font-bold text-xs text-slate-900">{s.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {s.instrument} ({s.level}) • {s.dayOfWeek} às {s.timeSlot}
                        </p>
                      </div>
                      <span className="text-xs text-amber-600 font-semibold">Ver Aluno →</span>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Professor */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-bold text-sm text-slate-900">Novo Cadastro de Professor</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Nome Completo *</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Prof. Roberto Carlos Silveira"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">WhatsApp</label>
                  <input
                    type="text"
                    placeholder="(11) 99999-9999"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">E-mail</label>
                  <input
                    type="email"
                    placeholder="professor@emesmusica.com.br"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Instrumentos que Leciona (separar por vírgula)</label>
                <input
                  type="text"
                  placeholder="Piano Clássico, Teclado, Harmonia Funcional"
                  value={instrumentsInput}
                  onChange={e => setInstrumentsInput(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Valor Hora/Aula (R$)</label>
                  <input
                    type="number"
                    value={hourlyRate}
                    onChange={e => setHourlyRate(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">% Comissão</label>
                  <input
                    type="number"
                    value={commission}
                    onChange={e => setCommission(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Mini Biografia / Formação</label>
                <textarea
                  rows={2}
                  placeholder="Formado pela EMESP/USP, especialidade em..."
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-lg"
                >
                  Cadastrar Professor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

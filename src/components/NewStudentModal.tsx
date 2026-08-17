import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { Student, StudentLevel, WeekDay } from '../types';
import { X, UserPlus, Music, Calendar, Clock, DollarSign } from 'lucide-react';

interface NewStudentModalProps {
  onClose: () => void;
}

export const NewStudentModal: React.FC<NewStudentModalProps> = ({ onClose }) => {
  const { addStudent, courses, professors, rooms } = useSchool();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [document, setDocument] = useState('');
  const [responsibleName, setResponsibleName] = useState('');
  const [responsiblePhone, setResponsiblePhone] = useState('');

  const [courseId, setCourseId] = useState(courses[0]?.id || '');
  const [instrument, setInstrument] = useState(courses[0]?.instruments[0] || 'Piano');
  const [level, setLevel] = useState<StudentLevel>('Iniciante');
  const [professorId, setProfessorId] = useState(professors[0]?.id || '');
  
  const [dayOfWeek, setDayOfWeek] = useState<WeekDay>('Segunda');
  const [timeSlot, setTimeSlot] = useState('14:00 - 15:00');
  const [roomId, setRoomId] = useState(rooms[0]?.id || 'room-1');
  
  const selectedCourse = courses.find(c => c.id === courseId);
  const [monthlyFee, setMonthlyFee] = useState<number>(selectedCourse?.defaultMonthlyFee || 280);
  const [dueDay, setDueDay] = useState<number>(10);
  const [notes, setNotes] = useState('');

  const handleCourseChange = (newCourseId: string) => {
    setCourseId(newCourseId);
    const crs = courses.find(c => c.id === newCourseId);
    if (crs) {
      setInstrument(crs.instruments[0] || '');
      setMonthlyFee(crs.defaultMonthlyFee);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const courseObj = courses.find(c => c.id === courseId);
    const profObj = professors.find(p => p.id === professorId);

    const newStudentData: Omit<Student, 'id'> = {
      name,
      email,
      phone,
      birthDate,
      document,
      responsibleName: responsibleName || undefined,
      responsiblePhone: responsiblePhone || undefined,
      courseId,
      courseName: courseObj?.name || 'Música',
      instrument,
      level,
      professorId,
      professorName: profObj?.name || 'Prof. Carlos Eduardo',
      dayOfWeek,
      timeSlot,
      roomId,
      status: 'active',
      monthlyFee: Number(monthlyFee) || 280,
      dueDay: Number(dueDay) || 10,
      enrollmentDate: new Date().toISOString().slice(0, 10),
      notes: notes || undefined,
      attendanceRate: 100,
    };

    addStudent(newStudentData);
    onClose();
  };

  return (
    <div id="new-student-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-amber-700" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Nova Matrícula de Aluno</h3>
              <p className="text-xs text-slate-500">Cadastre os dados cadastrais, curso e turma do Centro Musical EMES</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-xs text-slate-800">
          {/* Section: Dados Pessoais */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2.5 pb-1 border-b border-slate-100 flex items-center gap-1.5">
              <span>👤 1. Dados Pessoais do Aluno</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Nome Completo *</label>
                <input
                  id="student-name-input"
                  required
                  type="text"
                  placeholder="Ex: Lucas Nogueira Silveira"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-600 font-medium mb-1">WhatsApp / Telefone *</label>
                <input
                  id="student-phone-input"
                  required
                  type="text"
                  placeholder="Ex: (11) 98765-4321"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-600 font-medium mb-1">E-mail</label>
                <input
                  type="email"
                  placeholder="aluno@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-600 font-medium mb-1">CPF</label>
                <input
                  type="text"
                  placeholder="000.000.000-00"
                  value={document}
                  onChange={e => setDocument(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section: Responsável (opcional) */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <h5 className="font-semibold text-slate-700 mb-2">Responsável Legal (Caso menor de idade)</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-500 mb-1">Nome do Responsável</label>
                <input
                  type="text"
                  placeholder="Ex: Patrícia Nogueira (Mãe)"
                  value={responsibleName}
                  onChange={e => setResponsibleName(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white rounded-lg border border-slate-300 focus:border-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-500 mb-1">WhatsApp do Responsável</label>
                <input
                  type="text"
                  placeholder="Ex: (11) 98111-2230"
                  value={responsiblePhone}
                  onChange={e => setResponsiblePhone(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white rounded-lg border border-slate-300 focus:border-amber-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section: Curso & Turma */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2.5 pb-1 border-b border-slate-100 flex items-center gap-1.5">
              <span>🎶 2. Curso, Nível e Professor</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Curso / Modalidade</label>
                <select
                  value={courseId}
                  onChange={e => handleCourseChange(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none bg-white"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Instrumento / Foco</label>
                <input
                  type="text"
                  value={instrument}
                  onChange={e => setInstrument(e.target.value)}
                  placeholder="Ex: Piano Clássico"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Nível Musical</label>
                <select
                  value={level}
                  onChange={e => setLevel(e.target.value as StudentLevel)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none bg-white"
                >
                  <option value="Iniciante">Iniciante</option>
                  <option value="Intermediário">Intermediário</option>
                  <option value="Avançado">Avançado</option>
                  <option value="Kids">Kids (Infantil)</option>
                  <option value="Preparatório">Preparatório / Vestibular</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-600 font-medium mb-1">Professor Responsável</label>
                <select
                  value={professorId}
                  onChange={e => setProfessorId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none bg-white"
                >
                  {professors.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.instruments.slice(0, 2).join(', ')})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Sala de Aula</label>
                <select
                  value={roomId}
                  onChange={e => setRoomId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none bg-white"
                >
                  {rooms.map(r => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section: Grade & Financeiro */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2.5 pb-1 border-b border-slate-100 flex items-center gap-1.5">
              <span>📅 3. Horário & Financeiro</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Dia da Aula</label>
                <select
                  value={dayOfWeek}
                  onChange={e => setDayOfWeek(e.target.value as WeekDay)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none bg-white"
                >
                  <option value="Segunda">Segunda-feira</option>
                  <option value="Terça">Terça-feira</option>
                  <option value="Quarta">Quarta-feira</option>
                  <option value="Quinta">Quinta-feira</option>
                  <option value="Sexta">Sexta-feira</option>
                  <option value="Sábado">Sábado</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Horário</label>
                <input
                  type="text"
                  value={timeSlot}
                  onChange={e => setTimeSlot(e.target.value)}
                  placeholder="14:00 - 15:00"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Mensalidade (R$)</label>
                <input
                  type="number"
                  value={monthlyFee}
                  onChange={e => setMonthlyFee(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Dia do Vencimento</label>
                <input
                  type="number"
                  min="1"
                  max="28"
                  value={dueDay}
                  onChange={e => setDueDay(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-slate-600 font-medium mb-1">Anotações Pedagógicas Iniciais</label>
            <textarea
              rows={2}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Objetivos musicais, repertório que o aluno gosta ou observações do teste de nivelamento..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-amber-500 outline-none"
            />
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              id="submit-new-student-btn"
              type="submit"
              className="px-5 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-500 rounded-lg shadow-sm transition-all"
            >
              Confirmar Matrícula
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

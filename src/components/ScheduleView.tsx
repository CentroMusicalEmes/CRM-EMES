import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { WeekDay, AttendanceStatus, LessonSchedule } from '../types';
import {
  CalendarDays,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  Music,
  Building,
  User,
  Filter,
  X,
  AlertCircle,
} from 'lucide-react';

export const ScheduleView: React.FC = () => {
  const {
    schedules,
    students,
    professors,
    rooms,
    addSchedule,
    updateScheduleStatus,
    deleteSchedule,
    setSelectedStudent,
  } = useSchool();

  const [selectedDay, setSelectedDay] = useState<WeekDay>('Segunda');
  const [selectedRoom, setSelectedRoom] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Schedule Form State
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [professorId, setProfessorId] = useState(professors[0]?.id || '');
  const [roomId, setRoomId] = useState(rooms[0]?.id || '');
  const [dayOfWeek, setDayOfWeek] = useState<WeekDay>('Segunda');
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('15:00');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [lessonNotes, setLessonNotes] = useState('');

  const weekDays: WeekDay[] = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

  const filteredSchedules = schedules.filter(sch => {
    const matchDay = sch.dayOfWeek === selectedDay;
    const matchRoom = selectedRoom === 'all' || sch.roomId === selectedRoom;
    return matchDay && matchRoom;
  });

  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find(s => s.id === studentId);
    const pr = professors.find(p => p.id === professorId);
    const rm = rooms.find(r => r.id === roomId);

    addSchedule({
      studentId,
      studentName: st?.name || 'Aluno',
      professorId,
      professorName: pr?.name || 'Professor',
      courseName: st?.courseName || 'Música',
      instrument: st?.instrument || 'Instrumento',
      roomId,
      roomName: rm?.name || 'Sala 1',
      date,
      dayOfWeek,
      startTime,
      endTime,
      status: 'scheduled',
      lessonNotes: lessonNotes || undefined,
    });

    setShowAddModal(false);
  };

  return (
    <div id="schedule-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-amber-600" />
            <span>Agenda & Grade Semanal de Aulas</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Ocupação das salas acústicas, horários de professores e controle de presença em tempo real
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Agendar Aula</span>
        </button>
      </div>

      {/* WeekDay Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        {weekDays.map(day => {
          const dayCount = schedules.filter(s => s.dayOfWeek === day).length;
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-950/20'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>{day}-feira</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {dayCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Room Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto text-xs">
        <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider shrink-0 mr-1">
          Salas Acústicas:
        </span>
        <button
          onClick={() => setSelectedRoom('all')}
          className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
            selectedRoom === 'all'
              ? 'bg-amber-100 text-amber-900 font-bold border border-amber-300'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Todas as Salas ({rooms.length})
        </button>
        {rooms.map(room => (
          <button
            key={room.id}
            onClick={() => setSelectedRoom(room.id)}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              selectedRoom === room.id
                ? 'bg-amber-100 text-amber-900 font-bold border border-amber-300'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {room.name}
          </button>
        ))}
      </div>

      {/* Schedules List for Selected Day */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Aulas de {selectedDay}-feira ({filteredSchedules.length} aulas encontradas)
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredSchedules.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-xs">
              <CalendarDays className="w-10 h-10 mx-auto mb-2 text-slate-300" />
              <p className="font-semibold text-slate-600">Nenhuma aula agendada para {selectedDay}-feira nesta sala.</p>
              <p className="text-[11px] mt-1">Clique em "+ Agendar Aula" para registrar uma nova sessão.</p>
            </div>
          ) : (
            filteredSchedules.map(sch => {
              const student = students.find(s => s.id === sch.studentId);
              return (
                <div
                  key={sch.id}
                  className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    {/* Time pill */}
                    <div className="w-20 py-2 bg-slate-900 text-amber-400 rounded-xl flex flex-col items-center justify-center shrink-0 shadow-sm border border-slate-800">
                      <Clock className="w-3.5 h-3.5 mb-0.5 text-amber-400" />
                      <span className="text-xs font-bold">{sch.startTime}</span>
                      <span className="text-[10px] text-slate-400">{sch.endTime}</span>
                    </div>

                    {/* Lesson Data */}
                    <div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            if (student) setSelectedStudent(student);
                          }}
                          className="font-bold text-sm text-slate-900 hover:text-amber-600 transition-colors text-left"
                        >
                          {sch.studentName}
                        </button>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200">
                          {sch.instrument}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 mt-1 flex flex-wrap items-center gap-2">
                        <span>Docente: <strong>{sch.professorName}</strong></span>
                        <span>•</span>
                        <span className="text-slate-800 font-medium">📍 {sch.roomName}</span>
                      </p>

                      {sch.lessonNotes && (
                        <p className="text-[11px] text-amber-700 bg-amber-50/50 p-1.5 rounded-lg border border-amber-100/80 mt-2">
                          📝 <strong>Pauta da Aula:</strong> {sch.lessonNotes}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Attendance Controls */}
                  <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                    <button
                      onClick={() => updateScheduleStatus(sch.id, 'present')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                        sch.status === 'present'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{sch.status === 'present' ? 'Presente ✓' : 'Presente'}</span>
                    </button>

                    <button
                      onClick={() => updateScheduleStatus(sch.id, 'absent_justified')}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
                        sch.status === 'absent_justified'
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                      title="Falta Justificada"
                    >
                      Falta Justificada
                    </button>

                    <button
                      onClick={() => updateScheduleStatus(sch.id, 'rescheduled')}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
                        sch.status === 'rescheduled'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                      title="Reposição"
                    >
                      Reposição
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add Schedule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900">Agendar Aula na Grade</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSchedule} className="space-y-3">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Aluno Matriculado</label>
                <select
                  value={studentId}
                  onChange={e => setStudentId(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.courseName} - {s.instrument})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Professor Responsável</label>
                <select
                  value={professorId}
                  onChange={e => setProfessorId(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
                >
                  {professors.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.instruments.slice(0, 2).join(', ')})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Sala de Aula Acústica</label>
                <select
                  value={roomId}
                  onChange={e => setRoomId(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
                >
                  {rooms.map(r => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Dia da Semana</label>
                  <select
                    value={dayOfWeek}
                    onChange={e => setDayOfWeek(e.target.value as WeekDay)}
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
                  >
                    {weekDays.map(d => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">Início</label>
                  <input
                    type="text"
                    value={startTime}
                    onChange={e => setStartTime(e.target.value)}
                    placeholder="14:00"
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">Término</label>
                  <input
                    type="text"
                    value={endTime}
                    onChange={e => setEndTime(e.target.value)}
                    placeholder="15:00"
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Anotações / Metas da Aula</label>
                <textarea
                  rows={2}
                  placeholder="Escalas, leitura de partitura, peça do recital..."
                  value={lessonNotes}
                  onChange={e => setLessonNotes(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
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
                  Confirmar Agendamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

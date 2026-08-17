import React, { useState } from "react";
import {
  Calendar as CalendarIcon,
  Plus,
  Clock,
  Music,
  User,
  Users,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  XCircle,
  MessageSquare,
  Sparkles,
  X,
  Filter,
} from "lucide-react";
import { useSchool } from "../context/SchoolContext";
import { LessonEvent, Student } from "../types";

export const AgendaView: React.FC<{
  onSelectStudent: (student: Student) => void;
}> = ({ onSelectStudent }) => {
  const {
    lessons,
    professors,
    students,
    courses,
    leads,
    addLesson,
    updateLessonStatus,
    sendWhatsAppMessage,
    pushNotification,
  } = useSchool();

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [filterProf, setFilterProf] = useState("todos");
  const [filterRoom, setFilterRoom] = useState("todos");
  const [showAddLessonModal, setShowAddLessonModal] = useState(false);

  // New Lesson form state
  const [lessonType, setLessonType] = useState<LessonEvent["type"]>("regular");
  const [studentOrLeadId, setStudentOrLeadId] = useState(students[0]?.id || "");
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [profId, setProfId] = useState(professors[0]?.id || "");
  const [lessonDate, setLessonDate] = useState(selectedDate);
  const [startTime, setStartTime] = useState("15:00");
  const [endTime, setEndTime] = useState("16:00");
  const [room, setRoom] = useState("Sala 01 - Piano & Cordas");

  const filteredLessons = lessons.filter((l) => {
    const matchesDate = l.date === selectedDate;
    const matchesProf = filterProf === "todos" || l.professorId === filterProf;
    const matchesRoom = filterRoom === "todos" || l.room === filterRoom;
    return matchesDate && matchesProf && matchesRoom;
  });

  const roomsList = Array.from(new Set(lessons.map((l) => l.room)));

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedCourse = courses.find((c) => c.id === courseId) || courses[0];
    const selectedProf = professors.find((p) => p.id === profId) || professors[0];

    let studentName = "";
    let studentId = undefined;
    let leadName = undefined;
    let leadId = undefined;

    if (lessonType === "experimental") {
      const selectedLead = leads.find((l) => l.id === studentOrLeadId);
      leadName = selectedLead ? selectedLead.name : "Lead Experimental";
      leadId = selectedLead?.id;
    } else {
      const selectedStudent = students.find((s) => s.id === studentOrLeadId);
      studentName = selectedStudent ? selectedStudent.name : "Aluno Regular";
      studentId = selectedStudent?.id;
    }

    addLesson({
      date: lessonDate,
      startTime,
      endTime,
      room,
      professorId: selectedProf.id,
      professorName: selectedProf.name,
      courseId: selectedCourse.id,
      courseName: selectedCourse.name,
      studentId,
      studentName: studentName || undefined,
      leadId,
      leadName: leadName || undefined,
      status: "agendada",
      type: lessonType,
    });

    setShowAddLessonModal(false);
    pushNotification("success", "Aula agendada na grade com sucesso!");
  };

  const changeDateByDays = (days: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    setSelectedDate(d.toISOString().split("T")[0]);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-indigo-600" />
            Agenda & Grade de Aulas
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Controle diário de horários, salas, aulas experimentais e status de presença.
          </p>
        </div>

        <button
          onClick={() => {
            setLessonDate(selectedDate);
            setShowAddLessonModal(true);
          }}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Agendar Aula / Experimental</span>
        </button>
      </div>

      {/* Date Navigation & Filters Bar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Date Navigator */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => changeDateByDays(-1)}
            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={() => changeDateByDays(1)}
            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setSelectedDate(new Date().toISOString().split("T")[0])}
            className="px-3 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl cursor-pointer"
          >
            Hoje
          </button>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={filterProf}
            onChange={(e) => setFilterProf(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 flex-1 md:w-48"
          >
            <option value="todos">Todos os Professores</option>
            {professors.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={filterRoom}
            onChange={(e) => setFilterRoom(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500 flex-1 md:w-48"
          >
            <option value="todos">Todas as Salas</option>
            {roomsList.map((r, i) => (
              <option key={i} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Schedule Timeline Grid */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
        <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
          <div className="text-xs font-bold text-slate-700">
            Aulas Agendadas para {new Date(selectedDate + "T12:00:00").toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" })}
          </div>
          <span className="text-xs font-mono text-slate-400 font-semibold">{filteredLessons.length} aulas</span>
        </div>

        {filteredLessons.length === 0 ? (
          <div className="text-center py-16 text-slate-400 text-xs">
            Nenhuma aula encontrada para a data e filtros selecionados.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLessons.map((lesson) => {
              const isCompleted = lesson.status === "concluida";
              const isAbsence = lesson.status === "falta_aluno";
              const isCanceled = lesson.status === "cancelada";
              const isExperimental = lesson.type === "experimental";

              return (
                <div
                  key={lesson.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                    isCompleted
                      ? "bg-emerald-50/40 border-emerald-200"
                      : isAbsence
                      ? "bg-rose-50/40 border-rose-200"
                      : isCanceled
                      ? "bg-slate-100/70 border-slate-200 opacity-60"
                      : isExperimental
                      ? "bg-amber-50/50 border-amber-200"
                      : "bg-slate-50 border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-900 shadow-2xs">
                          {lesson.startTime} - {lesson.endTime}
                        </div>
                        {isExperimental && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold tracking-wider uppercase">
                            Experimental
                          </span>
                        )}
                        {lesson.type === "reposicao" && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500 text-white font-bold uppercase">
                            Reposição
                          </span>
                        )}
                      </div>

                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          isCompleted
                            ? "bg-emerald-100 text-emerald-700"
                            : isAbsence
                            ? "bg-rose-100 text-rose-700"
                            : isCanceled
                            ? "bg-slate-200 text-slate-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {lesson.status}
                      </span>
                    </div>

                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {lesson.studentName || lesson.leadName}
                      </div>
                      <div className="text-xs text-indigo-600 font-semibold mt-0.5">
                        {lesson.courseName}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-2">
                        <span>Prof: {lesson.professorName}</span>
                        <span>•</span>
                        <span>{lesson.room}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions toolbar */}
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-200/60">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateLessonStatus(lesson.id, "concluida")}
                        title="Marcar como Concluída"
                        className={`p-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          isCompleted
                            ? "bg-emerald-600 text-white"
                            : "bg-white border border-slate-200 text-emerald-700 hover:bg-emerald-50"
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => updateLessonStatus(lesson.id, "falta_aluno")}
                        title="Marcar Falta"
                        className={`p-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          isAbsence
                            ? "bg-rose-600 text-white"
                            : "bg-white border border-slate-200 text-rose-700 hover:bg-rose-50"
                        }`}
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => updateLessonStatus(lesson.id, "cancelada")}
                        title="Cancelar Aula"
                        className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-100 cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        const targetName = lesson.studentName || lesson.leadName || "Aluno";
                        sendWhatsAppMessage(
                          "(11) 99999-9999",
                          targetName,
                          `Olá, ${targetName}! Lembrando da sua aula de ${lesson.courseName} hoje às ${lesson.startTime} no Centro Musical.`
                        );
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <MessageSquare className="w-3 h-3" /> Lembrar no WhatsApp
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal Agendar Aula */}
      {showAddLessonModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-sm text-slate-900">Agendar Nova Aula na Grade</h3>
              <button onClick={() => setShowAddLessonModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateLesson} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Tipo de Aula</label>
                  <select
                    value={lessonType}
                    onChange={(e) => setLessonType(e.target.value as any)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800 font-semibold"
                  >
                    <option value="regular">Aula Regular</option>
                    <option value="experimental">⭐ Aula Experimental (Lead)</option>
                    <option value="reposicao">Reposição de Falta</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1 font-medium">
                    {lessonType === "experimental" ? "Lead Interessado" : "Aluno Matriculado"}
                  </label>
                  <select
                    value={studentOrLeadId}
                    onChange={(e) => setStudentOrLeadId(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  >
                    {lessonType === "experimental"
                      ? leads.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.name} ({l.interestCourse})
                          </option>
                        ))
                      : students.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.instrument})
                          </option>
                        ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Curso</label>
                  <select
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Professor</label>
                  <select
                    value={profId}
                    onChange={(e) => setProfId(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  >
                    {professors.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Data</label>
                  <input
                    type="date"
                    value={lessonDate}
                    onChange={(e) => setLessonDate(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Início</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Fim</label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 mb-1 font-medium">Sala</label>
                <input
                  type="text"
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowAddLessonModal(false)}
                  className="px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700"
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

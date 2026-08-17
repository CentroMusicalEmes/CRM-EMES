import React, { useState } from "react";
import {
  ClipboardCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send,
  MessageSquare,
  Users,
  Search,
  Filter,
  Calendar,
  AlertTriangle,
} from "lucide-react";
import { useSchool } from "../context/SchoolContext";
import { AttendanceRecord, AttendanceStatus, Student } from "../types";

export const AttendanceView: React.FC<{
  onSelectStudent: (student: Student) => void;
}> = ({ onSelectStudent }) => {
  const {
    students,
    attendances,
    professors,
    registerAttendance,
    sendWhatsAppMessage,
    pushNotification,
  } = useSchool();

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedProfId, setSelectedProfId] = useState("todos");
  const [filterStatus, setFilterStatus] = useState("todos");
  const [search, setSearch] = useState("");

  // Daily roll-call state for students
  const [dailyStatus, setDailyStatus] = useState<Record<string, AttendanceStatus>>({});

  const filteredStudents = students.filter((s) => {
    const matchesProf = selectedProfId === "todos" || s.professorId === selectedProfId;
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    return matchesProf && matchesSearch;
  });

  const handleSetStudentStatus = (student: Student, status: AttendanceStatus) => {
    setDailyStatus((prev) => ({ ...prev, [student.id]: status }));

    registerAttendance({
      date: selectedDate,
      studentId: student.id,
      studentName: student.name,
      courseName: student.courseName,
      classId: student.classId,
      professorId: student.professorId,
      professorName: student.professorName,
      status,
      notifiedResponsible: status === "falta",
    });

    if (status === "falta") {
      const respPhone = student.responsiblePhone || student.phone || "(11) 99999-9999";
      const respName = student.responsibleName || student.name;
      sendWhatsAppMessage(
        respPhone,
        respName,
        `Olá, ${respName}! Sentimos a falta de ${student.name} na aula de ${student.courseName} hoje (${selectedDate}). Caso precise justificar ou reagendar reposição, nos avise!`
      );
      pushNotification("info", `Alerta de falta enviado via WhatsApp para ${respName}!`);
    } else if (status === "presente") {
      pushNotification("success", `Presença confirmada para ${student.name}!`);
    }
  };

  const handleSaveAllPresent = () => {
    filteredStudents.forEach((st) => {
      handleSetStudentStatus(st, "presente");
    });
    pushNotification("success", "Todos os alunos filtrados marcados com presença!");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-indigo-600" />
            Frequência & Chamada Diária
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Registro de presenças e faltas em tempo real com disparo automático de aviso no WhatsApp dos pais.
          </p>
        </div>

        <button
          onClick={handleSaveAllPresent}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs cursor-pointer transition-all shrink-0"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Marcar Todos como Presentes</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center gap-3">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Calendar className="w-4 h-4 text-slate-400" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex-1 w-full">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar aluno na chamada..."
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
            />
          </div>
        </div>

        <div className="w-full md:w-56 shrink-0">
          <select
            value={selectedProfId}
            onChange={(e) => setSelectedProfId(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
          >
            <option value="todos">Todos os Professores</option>
            {professors.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Live Roll-Call Sheet */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700">
            Lista de Chamada do Dia ({filteredStudents.length} alunos)
          </span>
          <span className="text-[11px] text-slate-500">
            Avisos de ausência são disparados automaticamente via WhatsApp 📲
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredStudents.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              Nenhum aluno encontrado para os filtros selecionados.
            </div>
          ) : (
            filteredStudents.map((student) => {
              const currentStatus = dailyStatus[student.id];
              const isAtRisk = student.consecutiveAbsences >= 2;

              return (
                <div
                  key={student.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">{student.name}</span>
                        {isAtRisk && (
                          <span className="text-[10px] px-2 py-0.2 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center gap-0.5">
                            <AlertTriangle className="w-3 h-3 text-amber-600" /> {student.consecutiveAbsences} faltas
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {student.courseName} • Prof: {student.professorName} • {student.schedule.room}
                      </div>
                    </div>
                  </div>

                  {/* Attendance Toggle Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      id={`btn-att-present-${student.id}`}
                      onClick={() => handleSetStudentStatus(student, "presente")}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                        currentStatus === "presente"
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Presente
                    </button>

                    <button
                      id={`btn-att-absent-${student.id}`}
                      onClick={() => handleSetStudentStatus(student, "falta")}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                        currentStatus === "falta"
                          ? "bg-rose-600 text-white shadow-xs"
                          : "bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700"
                      }`}
                    >
                      <AlertCircle className="w-3.5 h-3.5" /> Falta (Avisar Pais)
                    </button>

                    <button
                      onClick={() => handleSetStudentStatus(student, "justificada")}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                        currentStatus === "justificada"
                          ? "bg-amber-600 text-white shadow-xs"
                          : "bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-700"
                      }`}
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

      {/* Historical Records Log */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
        <h3 className="text-xs font-bold text-slate-800 mb-3">Histórico Recente de Chamadas Registradas</h3>
        <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto custom-scrollbar">
          {attendances.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">Nenhuma chamada registrada anteriormente.</p>
          ) : (
            attendances.map((att) => (
              <div key={att.id} className="py-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{att.studentName}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-600">{att.courseName}</span>
                  <span className="text-slate-400">• {att.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  {att.notifiedResponsible && (
                    <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" /> WhatsApp Enviado
                    </span>
                  )}
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      att.status === "presente"
                        ? "bg-emerald-100 text-emerald-700"
                        : att.status === "falta"
                        ? "bg-rose-100 text-rose-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {att.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

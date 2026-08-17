import React, { useState } from "react";
import {
  Users2,
  Music,
  Plus,
  Users,
  Clock,
  Calendar,
  DollarSign,
  ChevronRight,
  BookOpen,
  X,
} from "lucide-react";
import { useSchool } from "../context/SchoolContext";
import { Course, SchoolClass, Student } from "../types";

export const ClassesAndCoursesView: React.FC<{
  initialTab?: "classes" | "courses";
  onSelectStudent: (student: Student) => void;
}> = ({ initialTab = "classes", onSelectStudent }) => {
  const { classes, courses, professors, students, addCourse, addClass } = useSchool();
  const [tab, setTab] = useState<"classes" | "courses">(initialTab);

  // New Course modal
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [courseName, setCourseName] = useState("");
  const [courseDescription, setCourseDescription] = useState("");
  const [courseMonthlyFee, setCourseMonthlyFee] = useState(350);
  const [courseDuration, setCourseDuration] = useState("50 minutos");
  const [courseCategory, setCourseCategory] = useState<Course["category"]>("instrumento");

  // New Class modal
  const [showClassModal, setShowClassModal] = useState(false);
  const [className, setClassName] = useState("");
  const [classCourseId, setClassCourseId] = useState(courses[0]?.id || "");
  const [classProfId, setClassProfId] = useState(professors[0]?.id || "");
  const [classDayOfWeek, setClassDayOfWeek] = useState<Student["schedule"]["dayOfWeek"]>("Sábado");
  const [classStartTime, setClassStartTime] = useState("10:00");
  const [classEndTime, setClassEndTime] = useState("11:30");
  const [classRoom, setClassRoom] = useState("Sala 01 - Auditório & Prática");
  const [classCapacity, setClassCapacity] = useState(8);

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseName.trim()) return;

    addCourse({
      name: courseName,
      description: courseDescription,
      defaultMonthlyFee: Number(courseMonthlyFee),
      durationPerClass: courseDuration,
      category: courseCategory,
      activeStudentsCount: 0,
    });

    setCourseName("");
    setCourseDescription("");
    setShowCourseModal(false);
  };

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!className.trim()) return;

    const course = courses.find((c) => c.id === classCourseId) || courses[0];
    const prof = professors.find((p) => p.id === classProfId) || professors[0];

    addClass({
      name: className,
      courseId: course.id,
      courseName: course.name,
      professorId: prof.id,
      professorName: prof.name,
      dayOfWeek: classDayOfWeek,
      startTime: classStartTime,
      endTime: classEndTime,
      room: classRoom,
      maxCapacity: Number(classCapacity),
      enrolledStudentIds: [],
    });

    setClassName("");
    setShowClassModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Header & Sub-nav */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            {tab === "classes" ? (
              <>
                <Users2 className="w-5 h-5 text-indigo-600" />
                Turmas Coletivas & Prática em Conjunto
              </>
            ) : (
              <>
                <Music className="w-5 h-5 text-indigo-600" />
                Grade de Cursos & Instrumentos
              </>
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Organização de horários de grupo, capacidades de sala e precificação de cursos.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Tab Switcher */}
          <div className="p-1 bg-slate-100 rounded-xl flex items-center gap-1 text-xs font-semibold">
            <button
              onClick={() => setTab("classes")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                tab === "classes" ? "bg-white text-indigo-600 shadow-2xs" : "text-slate-600"
              }`}
            >
              Turmas ({classes.length})
            </button>
            <button
              onClick={() => setTab("courses")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                tab === "courses" ? "bg-white text-indigo-600 shadow-2xs" : "text-slate-600"
              }`}
            >
              Cursos ({courses.length})
            </button>
          </div>

          {tab === "classes" ? (
            <button
              onClick={() => setShowClassModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Nova Turma</span>
            </button>
          ) : (
            <button
              onClick={() => setShowCourseModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Curso</span>
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: TURMAS */}
      {tab === "classes" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {classes.map((cls) => {
            const classStudents = students.filter(
              (s) => s.classId === cls.id || cls.enrolledStudentIds.includes(s.id)
            );
            const occupancy = Math.round((classStudents.length / cls.maxCapacity) * 100);

            return (
              <div
                key={cls.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">{cls.name}</h3>
                      <span className="text-[11px] text-indigo-600 font-semibold">{cls.courseName}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
                      {cls.room.split("-")[0]}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-2.5">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-medium text-slate-800">
                        {cls.dayOfWeek} das {cls.startTime} às {cls.endTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                      <span>Prof: {cls.professorName}</span>
                    </div>
                  </div>

                  {/* Occupancy bar */}
                  <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Ocupação da Turma:</span>
                      <span className="font-bold text-slate-800">
                        {classStudents.length} / {cls.maxCapacity} alunos ({occupancy}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          occupancy >= 100
                            ? "bg-rose-500"
                            : occupancy >= 70
                            ? "bg-amber-500"
                            : "bg-indigo-600"
                        }`}
                        style={{ width: `${Math.min(occupancy, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Students in class */}
                  <div className="border-t border-slate-100 pt-2.5">
                    <div className="text-[11px] font-semibold text-slate-500 mb-1.5">Alunos na Turma:</div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {classStudents.length === 0 ? (
                        <span className="text-xs text-slate-400 italic">Nenhum aluno matriculado</span>
                      ) : (
                        classStudents.map((st) => (
                          <button
                            key={st.id}
                            onClick={() => onSelectStudent(st)}
                            className="text-[10px] font-semibold px-2 py-1 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 rounded-lg cursor-pointer transition-colors"
                          >
                            {st.name}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: CURSOS */}
      {tab === "courses" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => {
            const courseStudents = students.filter((s) => s.enrolledCourseId === course.id);

            return (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">{course.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-semibold uppercase">
                        {course.category}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-emerald-600 block">
                        R$ {course.defaultMonthlyFee}
                      </span>
                      <span className="text-[10px] text-slate-400">/ mensal</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{course.description}</p>

                  <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-2.5">
                    <div className="flex items-center justify-between">
                      <span>Duração da Aula:</span>
                      <span className="font-semibold text-slate-800">{course.durationPerClass}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Total de Alunos Matriculados:</span>
                      <span className="font-bold text-indigo-600">{courseStudents.length} alunos</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Nova Turma */}
      {showClassModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-sm text-slate-900">Criar Nova Turma Coletiva</h3>
              <button onClick={() => setShowClassModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateClass} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 mb-1 font-medium">Nome da Turma *</label>
                <input
                  type="text"
                  required
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Ex: Prática de Banda Rock Iniciante"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Curso / Disciplina</label>
                  <select
                    value={classCourseId}
                    onChange={(e) => setClassCourseId(e.target.value)}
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
                  <label className="block text-slate-600 mb-1 font-medium">Professor Responsável</label>
                  <select
                    value={classProfId}
                    onChange={(e) => setClassProfId(e.target.value)}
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
                  <label className="block text-slate-600 mb-1 font-medium">Dia da Semana</label>
                  <select
                    value={classDayOfWeek}
                    onChange={(e) => setClassDayOfWeek(e.target.value as any)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  >
                    <option value="Segunda">Segunda</option>
                    <option value="Terça">Terça</option>
                    <option value="Quarta">Quarta</option>
                    <option value="Quinta">Quinta</option>
                    <option value="Sexta">Sexta</option>
                    <option value="Sábado">Sábado</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Início</label>
                  <input
                    type="time"
                    value={classStartTime}
                    onChange={(e) => setClassStartTime(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Término</label>
                  <input
                    type="time"
                    value={classEndTime}
                    onChange={(e) => setClassEndTime(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Sala</label>
                  <input
                    type="text"
                    value={classRoom}
                    onChange={(e) => setClassRoom(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Capacidade Máxima</label>
                  <input
                    type="number"
                    value={classCapacity}
                    onChange={(e) => setClassCapacity(Number(e.target.value))}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800 font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowClassModal(false)}
                  className="px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700"
                >
                  Criar Turma
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Novo Curso */}
      {showCourseModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-sm text-slate-900">Cadastrar Novo Curso</h3>
              <button onClick={() => setShowCourseModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCourse} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 mb-1 font-medium">Nome do Curso *</label>
                <input
                  type="text"
                  required
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="Ex: Saxofone & Metais"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-600 mb-1 font-medium">Descrição / Metodologia</label>
                <textarea
                  rows={2}
                  value={courseDescription}
                  onChange={(e) => setCourseDescription(e.target.value)}
                  placeholder="Objetivos do curso, metodologia e repertório abordado"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Valor Mensal (R$)</label>
                  <input
                    type="number"
                    value={courseMonthlyFee}
                    onChange={(e) => setCourseMonthlyFee(Number(e.target.value))}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Duração da Aula</label>
                  <input
                    type="text"
                    value={courseDuration}
                    onChange={(e) => setCourseDuration(e.target.value)}
                    placeholder="50 minutos"
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Categoria</label>
                  <select
                    value={courseCategory}
                    onChange={(e) => setCourseCategory(e.target.value as any)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  >
                    <option value="instrumento">Instrumento</option>
                    <option value="canto">Canto</option>
                    <option value="teoria">Teoria Musical</option>
                    <option value="infantil">Musicalização</option>
                    <option value="grupo">Prática de Conjunto</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowCourseModal(false)}
                  className="px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700"
                >
                  Salvar Curso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

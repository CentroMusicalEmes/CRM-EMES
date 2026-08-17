import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { Course } from '../types';
import { Music, Plus, Edit2, Users, DollarSign, Clock, CheckCircle2, Sparkles } from 'lucide-react';

export const CoursesView: React.FC = () => {
  const { courses, students, addCourse, updateCourse } = useSchool();
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [showNewCourseModal, setShowNewCourseModal] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Course['category']>('Instrumento');
  const [instrumentsInput, setInstrumentsInput] = useState('');
  const [defaultMonthlyFee, setDefaultMonthlyFee] = useState(280);
  const [durationMinutes, setDurationMinutes] = useState(50);
  const [description, setDescription] = useState('');

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addCourse({
      name,
      category,
      instruments: instrumentsInput.split(',').map(s => s.trim()).filter(Boolean),
      description,
      defaultMonthlyFee: Number(defaultMonthlyFee) || 280,
      durationMinutes: Number(durationMinutes) || 50,
      iconName: 'Music',
      color: '#0284c7',
    });

    setName('');
    setInstrumentsInput('');
    setDescription('');
    setShowNewCourseModal(false);
  };

  const handleUpdateCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse) return;

    updateCourse(editingCourse.id, {
      name: editingCourse.name,
      defaultMonthlyFee: Number(editingCourse.defaultMonthlyFee),
      durationMinutes: Number(editingCourse.durationMinutes),
      description: editingCourse.description,
    });
    setEditingCourse(null);
  };

  return (
    <div id="courses-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Music className="w-5 h-5 text-amber-600" />
            <span>Cursos & Modalidades Musicais</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Catálogo de cursos do Centro Musical EMES, valores de referência e duração das aulas
          </p>
        </div>

        <button
          onClick={() => setShowNewCourseModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Novo Curso</span>
        </button>
      </div>

      {/* Courses Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {courses.map(course => {
          const studentCount = students.filter(s => s.courseId === course.id).length;
          return (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                      <Music className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">{course.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold uppercase tracking-wider">
                        {course.category}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setEditingCourse(course)}
                    className="text-slate-400 hover:text-amber-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
                    title="Editar Curso"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-3 text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100 min-h-[60px]">
                  {course.description}
                </p>

                {/* Instruments Included */}
                <div className="mt-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Instrumentos & Focos:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {course.instruments.map((inst, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[10px]">
                        {inst}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Course Footer Info */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Mensalidade Padrão</span>
                  <span className="font-black text-slate-900 text-sm">R$ {course.defaultMonthlyFee.toFixed(2)}</span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase block">Duração da Aula</span>
                  <span className="font-bold text-slate-700">{course.durationMinutes} minutos</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Course Modal */}
      {editingCourse && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 p-6 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-slate-900">Editar Curso: {editingCourse.name}</h3>
            <form onSubmit={handleUpdateCourseSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Nome do Curso</label>
                <input
                  type="text"
                  value={editingCourse.name}
                  onChange={e => setEditingCourse({ ...editingCourse, name: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Mensalidade Padrão (R$)</label>
                <input
                  type="number"
                  value={editingCourse.defaultMonthlyFee}
                  onChange={e => setEditingCourse({ ...editingCourse, defaultMonthlyFee: Number(e.target.value) })}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Duração (minutos)</label>
                <input
                  type="number"
                  value={editingCourse.durationMinutes}
                  onChange={e => setEditingCourse({ ...editingCourse, durationMinutes: Number(e.target.value) })}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Descrição / Ementa</label>
                <textarea
                  rows={3}
                  value={editingCourse.description}
                  onChange={e => setEditingCourse({ ...editingCourse, description: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingCourse(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-lg"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Course Modal */}
      {showNewCourseModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 p-6 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-slate-900">Novo Curso no Centro Musical EMES</h3>
            <form onSubmit={handleCreateCourse} className="space-y-3">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Nome do Curso *</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Cavaquinho & Samba"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Categoria</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
                  >
                    <option value="Instrumento">Instrumento</option>
                    <option value="Vocal">Vocal</option>
                    <option value="Teoria & Prática">Teoria & Prática</option>
                    <option value="Infantil">Infantil</option>
                    <option value="Produção">Produção Musical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">Mensalidade (R$)</label>
                  <input
                    type="number"
                    value={defaultMonthlyFee}
                    onChange={e => setDefaultMonthlyFee(Number(e.target.value))}
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Instrumentos / Focos (separar por vírgula)</label>
                <input
                  type="text"
                  placeholder="Cavaquinho, Banjo, Harmonia de Samba"
                  value={instrumentsInput}
                  onChange={e => setInstrumentsInput(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Descrição / Metodologia</label>
                <textarea
                  rows={2}
                  placeholder="Ementa do curso e dinâmica das aulas..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewCourseModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-lg"
                >
                  Cadastrar Curso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

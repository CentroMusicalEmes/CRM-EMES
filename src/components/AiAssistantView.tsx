import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  Sparkles,
  BookOpen,
  Music,
  Send,
  Copy,
  Check,
  FileText,
  Lightbulb,
  MessageSquare,
  Award,
} from 'lucide-react';

export const AiAssistantView: React.FC = () => {
  const {
    students,
    courses,
    callAiPedagogicalPlan,
    callAiExerciseSuggestions,
    callAiLeadResponse,
    callAiStudentSummary,
    sendWhatsAppMessage,
  } = useSchool();

  const [aiMode, setAiMode] = useState<'pedagogical' | 'exercises' | 'recital' | 'whatsapp'>('pedagogical');
  const [loading, setLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState('');
  const [copied, setCopied] = useState(false);

  // Form states
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [topic, setTopic] = useState('Escala Pentatônica e Improvisação');
  const [genre, setGenre] = useState('MPB e Bossa Nova');
  const [durationWeeks, setDurationWeeks] = useState('8 semanas');

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  const handleGeneratePlan = async () => {
    if (!selectedStudent) return;
    setLoading(true);
    setAiOutput('');
    try {
      const response = await callAiPedagogicalPlan(
        selectedStudent.name,
        selectedStudent.instrument,
        selectedStudent.level,
        genre,
        topic
      );
      setAiOutput(response);
    } catch (e) {
      console.error(e);
      setAiOutput('Erro ao conectar com o assistente de IA. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateExercises = async () => {
    if (!selectedStudent) return;
    setLoading(true);
    setAiOutput('');
    try {
      const response = await callAiExerciseSuggestions(
        selectedStudent.instrument,
        selectedStudent.level,
        topic
      );
      setAiOutput(response);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(aiOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="ai-assistant-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 text-white p-6 rounded-2xl border border-purple-800/40 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Inteligência Artificial Pedagógica Gemini</span>
            </div>
            <h1 className="text-xl font-black">Assistente Didático & Musical EMES</h1>
            <p className="text-xs text-slate-300 max-w-xl">
              Crie planos de ensino individuais de 8 semanas, repertórios para recitais, exercícios técnicos graduados e mensagens pedagógicas automáticas.
            </p>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Parameters Form */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            1. Selecione o Módulo de IA
          </h2>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setAiMode('pedagogical')}
              className={`p-2.5 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                aiMode === 'pedagogical'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Plano de Ensino</span>
            </button>

            <button
              onClick={() => setAiMode('exercises')}
              className={`p-2.5 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                aiMode === 'exercises'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Music className="w-4 h-4" />
              <span>Exercícios Práticos</span>
            </button>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Aluno Selecionado</label>
              <select
                value={selectedStudentId}
                onChange={e => setSelectedStudentId(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-300 rounded-lg outline-none"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {s.instrument} ({s.level})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Foco / Dificuldade / Tópico</label>
              <input
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="Ex: Leitura de partitura, velocidade de palhetada..."
                className="w-full p-2 text-xs border border-slate-300 rounded-lg outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Gênero / Estilo de Preferência</label>
              <input
                type="text"
                value={genre}
                onChange={e => setGenre(e.target.value)}
                placeholder="Ex: MPB, Rock Clássico, Jazz, Erudito..."
                className="w-full p-2 text-xs border border-slate-300 rounded-lg outline-none focus:border-purple-500"
              />
            </div>

            <button
              id="btn-trigger-gemini-ai"
              disabled={loading}
              onClick={aiMode === 'pedagogical' ? handleGeneratePlan : handleGenerateExercises}
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all mt-3"
            >
              <Sparkles className="w-4 h-4 text-purple-200" />
              <span>{loading ? 'Consultando Gemini AI...' : 'Gerar Conteúdo com IA'}</span>
            </button>
          </div>
        </div>

        {/* Right Side: Generated Output Preview */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between space-y-4 min-h-[420px]">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-purple-600" />
                <span>Resultado Gerado pela Inteligência Artificial</span>
              </h3>

              {aiOutput && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs text-purple-600 font-semibold hover:underline"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copiado!' : 'Copiar Texto'}</span>
                </button>
              )}
            </div>

            <div className="mt-4">
              {loading ? (
                <div className="py-20 text-center space-y-3 text-slate-400">
                  <Sparkles className="w-10 h-10 mx-auto text-purple-500 animate-spin" />
                  <p className="font-semibold text-slate-700 text-sm">O modelo Gemini está estruturando a didática musical...</p>
                  <p className="text-xs text-slate-400">Personalizando exercícios e metodologia para {selectedStudent?.name}</p>
                </div>
              ) : aiOutput ? (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl whitespace-pre-wrap text-xs text-slate-800 leading-relaxed font-sans max-h-[500px] overflow-y-auto">
                  {aiOutput}
                </div>
              ) : (
                <div className="py-20 text-center text-slate-400 text-xs space-y-2">
                  <BookOpen className="w-10 h-10 mx-auto text-slate-300" />
                  <p className="font-semibold text-slate-600">Nenhum conteúdo gerado ainda.</p>
                  <p>Configure os parâmetros à esquerda e clique em "Gerar Conteúdo com IA".</p>
                </div>
              )}
            </div>
          </div>

          {aiOutput && selectedStudent && (
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                Pronto para compartilhar com <strong>{selectedStudent.name}</strong>
              </span>

              <button
                onClick={() => sendWhatsAppMessage(selectedStudent.phone, selectedStudent.name, aiOutput)}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Enviar pelo WhatsApp</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

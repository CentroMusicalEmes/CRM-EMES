import React, { useState } from "react";
import {
  UserCheck,
  Plus,
  Search,
  MessageSquare,
  DollarSign,
  Users,
  Shield,
  Phone,
  Mail,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";
import { useSchool } from "../context/SchoolContext";
import { Responsible, Student } from "../types";

export const ResponsiblesView: React.FC<{
  onSelectStudent: (student: Student) => void;
}> = ({ onSelectStudent }) => {
  const { responsibles, students, addResponsible, sendWhatsAppMessage, financialRecords } = useSchool();

  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  // New Responsible Form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cpf, setCpf] = useState("");
  const [relationship, setRelationship] = useState<Responsible["relationship"]>("Mãe");
  const [notes, setNotes] = useState("");

  const filteredResponsibles = responsibles.filter((r) => {
    return (
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.cpf.includes(search) ||
      r.phone.includes(search)
    );
  });

  const handleCreateResponsible = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addResponsible({
      name,
      email,
      phone,
      cpf,
      relationship,
      notes,
    });

    setName("");
    setEmail("");
    setPhone("");
    setCpf("");
    setNotes("");
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-600" />
            Responsáveis Legais & Financeiros ({responsibles.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Gestão dos pais e responsáveis, alunos vinculados e controle consolidado de cobrança.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Novo Responsável</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar por nome do responsável, CPF ou telefone..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResponsibles.map((resp) => {
          const linkedStudents = students.filter(
            (s) => s.responsibleId === resp.id || (s.responsibleName && s.responsibleName === resp.name)
          );

          const hasOverdue = financialRecords.some(
            (f) =>
              (f.responsibleName === resp.name || linkedStudents.some((ls) => ls.id === f.studentId)) &&
              f.status === "vencido"
          );

          return (
            <div
              key={resp.id}
              className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-slate-900">{resp.name}</div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold inline-block mt-1">
                      {resp.relationship}
                    </span>
                  </div>

                  {hasOverdue ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Inadimplente
                    </span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Em Dia
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-2.5">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{resp.phone || "Não informado"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{resp.email || "Não informado"}</span>
                  </div>
                  {resp.cpf && (
                    <div className="flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-mono text-[11px]">CPF: {resp.cpf}</span>
                    </div>
                  )}
                </div>

                {/* Linked Students */}
                <div className="border-t border-slate-100 pt-2.5">
                  <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
                    Alunos Vinculados ({linkedStudents.length}):
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {linkedStudents.length === 0 ? (
                      <span className="text-[11px] text-slate-400 italic">Nenhum aluno associado</span>
                    ) : (
                      linkedStudents.map((st) => (
                        <button
                          key={st.id}
                          onClick={() => onSelectStudent(st)}
                          className="text-[10px] font-semibold px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <span>{st.name}</span>
                          <span className="text-slate-400">({st.instrument})</span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-4 pt-3 border-t border-slate-100">
                <button
                  onClick={() => {
                    sendWhatsAppMessage(
                      resp.phone,
                      resp.name,
                      `Olá, ${resp.name}! Tudo bem? Entramos em contato da secretaria do Centro Musical.`
                    );
                  }}
                  className="w-full py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Enviar WhatsApp
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-sm text-slate-900">Novo Responsável Legal</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateResponsible} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 mb-1 font-medium">Nome Completo *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Carla Mendes de Oliveira"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">WhatsApp / Telefone *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 98765-4321"
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Grau de Parentesco</label>
                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value as any)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  >
                    <option value="Mãe">Mãe</option>
                    <option value="Pai">Pai</option>
                    <option value="Responsável Legal">Responsável Legal</option>
                    <option value="Tutor">Tutor</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">CPF</label>
                  <input
                    type="text"
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                    placeholder="000.000.000-00"
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">E-mail</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@dominio.com"
                    className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 mb-1 font-medium">Observações Gerais</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Prefere avisos financeiros via WhatsApp"
                  className="w-full p-2 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700"
                >
                  Cadastrar Responsável
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

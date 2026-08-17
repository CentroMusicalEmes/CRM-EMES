import React, { useState } from "react";
import {
  FolderLock,
  FileText,
  Download,
  Upload,
  Plus,
  Search,
  Music,
  FileCode,
  Shield,
} from "lucide-react";
import { useSchool } from "../context/SchoolContext";

interface DocItem {
  id: string;
  title: string;
  category: "contrato" | "partitura" | "regulamento" | "recibo";
  fileType: string;
  size: string;
  updatedAt: string;
}

export const DocumentsView: React.FC = () => {
  const { pushNotification } = useSchool();
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("todos");

  const [documents, setDocuments] = useState<DocItem[]>([
    {
      id: "doc-1",
      title: "Contrato Padrão de Prestação de Serviços Musicais 2026",
      category: "contrato",
      fileType: "PDF",
      size: "245 KB",
      updatedAt: "01/02/2026",
    },
    {
      id: "doc-2",
      title: "Regulamento Interno de Faltas e Reposições de Aulas",
      category: "regulamento",
      fileType: "PDF",
      size: "120 KB",
      updatedAt: "15/01/2026",
    },
    {
      id: "doc-3",
      title: "Termo de Autorização de Uso de Imagem e Voz (Recitais)",
      category: "contrato",
      fileType: "PDF",
      size: "95 KB",
      updatedAt: "10/01/2026",
    },
    {
      id: "doc-4",
      title: "Partitura & Cifra: Garota de Ipanema (Arranjo Didático)",
      category: "partitura",
      fileType: "PDF / MusicXML",
      size: "1.2 MB",
      updatedAt: "28/02/2026",
    },
    {
      id: "doc-5",
      title: "Método de Bateria: Rudimentos Básicos e Grooves",
      category: "partitura",
      fileType: "PDF",
      size: "3.4 MB",
      updatedAt: "05/03/2026",
    },
    {
      id: "doc-6",
      title: "Modelo de Recibo de Quitação de Mensalidade",
      category: "recibo",
      fileType: "DOCX",
      size: "60 KB",
      updatedAt: "12/02/2026",
    },
  ]);

  const filteredDocs = documents.filter((d) => {
    const matchesCategory = filterCategory === "todos" || d.category === filterCategory;
    const matchesSearch = d.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FolderLock className="w-5 h-5 text-indigo-600" />
            Biblioteca de Documentos & Partituras
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Repositório central de contratos, termos, partituras didáticas, métodos e recibos.
          </p>
        </div>

        <button
          onClick={() => pushNotification("success", "Arquivo adicionado à biblioteca com sucesso!")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>+ Upload de Documento</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por título do documento, partitura ou contrato..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="w-full md:w-56 shrink-0">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-indigo-500"
          >
            <option value="todos">Todas as Categorias</option>
            <option value="contrato">Contratos & Termos</option>
            <option value="partitura">Partituras & Métodos</option>
            <option value="regulamento">Regulamentos</option>
            <option value="recibo">Recibos & Financeiro</option>
          </select>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
                  {doc.category === "partitura" ? (
                    <Music className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold uppercase">
                  {doc.category}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-xs text-slate-900 leading-snug">{doc.title}</h4>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-2">
                  <span>{doc.fileType}</span>
                  <span>•</span>
                  <span>{doc.size}</span>
                  <span>•</span>
                  <span>{doc.updatedAt}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end">
              <button
                onClick={() => pushNotification("info", `Iniciando download de: ${doc.title}`)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Baixar Arquivo
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

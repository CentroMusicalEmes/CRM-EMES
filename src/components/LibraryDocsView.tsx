import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { BookOpen, FileText, Download, Printer, Search, Plus, Music, Award } from 'lucide-react';

interface LibraryDoc {
  id: string;
  title: string;
  category: 'Contratos' | 'Partituras' | 'Métodos & Apostilas' | 'Recitais';
  instrument: string;
  level: string;
  description: string;
}

export const LibraryDocsView: React.FC = () => {
  const { settings } = useSchool();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const docs: LibraryDoc[] = [
    {
      id: 'doc-1',
      title: 'Contrato Padrão de Prestação de Serviços Musicais 2026',
      category: 'Contratos',
      instrument: 'Geral',
      level: 'Todos',
      description: 'Minuta completa com cláusulas de frequência, trancamento, direitos de imagem para recitais e regras de reposição.',
    },
    {
      id: 'doc-2',
      title: 'Apostila EMES: Teoria e Percepção Musical Nível 1',
      category: 'Métodos & Apostilas',
      instrument: 'Teoria',
      level: 'Iniciante',
      description: 'Claves de Sol e Fá, valores rítmicos, compassos simples, intervalos e ditados melódicos fundamentais.',
    },
    {
      id: 'doc-3',
      title: 'Hanon O Pianista Virtuoso - Exercícios 1 a 20 (Dedilhado EMES)',
      category: 'Partituras',
      instrument: 'Piano',
      level: 'Iniciante / Intermediário',
      description: 'Exercícios técnicos para independência e agilidade de dedos com anotações didáticas de postura.',
    },
    {
      id: 'doc-4',
      title: 'Método de Violão Popular & Bossa Nova (Cadência II-V-I)',
      category: 'Métodos & Apostilas',
      instrument: 'Violão',
      level: 'Intermediário',
      description: 'Harmonia funcional prática, acordes com sétima e nona, e levadas rítmicas brasileiras.',
    },
    {
      id: 'doc-5',
      title: 'Guia do Aluno & Regras do Recital de Fim de Ano 2026',
      category: 'Recitais',
      instrument: 'Geral',
      level: 'Todos',
      description: 'Informações sobre ensaios gerais, passagem de som no teatro e código de vestimenta para a apresentação.',
    },
  ];

  const filteredDocs = docs.filter(d => {
    const matchSearch =
      d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.instrument.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = categoryFilter === 'all' || d.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const handlePrintDoc = (doc: LibraryDoc) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${doc.title} - ${settings.schoolName}</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; }
            .header { border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
            .title { font-size: 20px; font-weight: bold; color: #0f172a; }
            .school { color: #d97706; font-weight: bold; }
            .content { font-size: 14px; margin-top: 20px; white-space: pre-wrap; }
            .footer { margin-top: 50px; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 15px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="school">${settings.schoolName}</div>
            <div class="title">${doc.title}</div>
            <div>Categoria: ${doc.category} • Instrumento: ${doc.instrument} • Nível: ${doc.level}</div>
          </div>
          <div class="content">
            <h3>Documento Oficial de Uso Didático e Administrativo</h3>
            <p>${doc.description}</p>
            <p>Este documento faz parte do acervo pedagógico oficial do ${settings.schoolName}. Todos os direitos de aplicação didática são reservados para os alunos e professores cadastrados.</p>
          </div>
          <div class="footer">
            ${settings.schoolName} • ${settings.address} • Tel: ${settings.phone}
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div id="library-docs-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-600" />
          <span>Biblioteca de Métodos, Partituras & Contratos</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Acervo digital pedagógico, minutas contratuais, métodos didáticos e materiais para impressão
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar apostila, partitura, contrato..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-amber-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-none"
          >
            <option value="all">Todas as Categorias</option>
            <option value="Contratos">Contratos</option>
            <option value="Métodos & Apostilas">Métodos & Apostilas</option>
            <option value="Partituras">Partituras</option>
            <option value="Recitais">Recitais</option>
          </select>
        </div>

        <span className="text-xs text-slate-500 font-medium">
          {filteredDocs.length} documentos disponíveis
        </span>
      </div>

      {/* Docs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredDocs.map(doc => (
          <div
            key={doc.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold uppercase tracking-wider">
                  {doc.category}
                </span>
                <span className="text-[10px] text-slate-500 font-medium">
                  {doc.instrument} • {doc.level}
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 mt-2">{doc.title}</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100 min-h-[70px]">
                {doc.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => handlePrintDoc(doc)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir / PDF</span>
              </button>

              <button
                onClick={() => handlePrintDoc(doc)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-lg text-xs font-bold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

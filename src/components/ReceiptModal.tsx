import React from 'react';
import { useSchool } from '../context/SchoolContext';
import { MonthlyFee } from '../types';
import { X, Printer, Share2, CheckCircle2, Music, Building } from 'lucide-react';

interface ReceiptModalProps {
  fee: MonthlyFee;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ fee, onClose }) => {
  const { settings, students, sendWhatsAppMessage } = useSchool();
  const student = students.find(s => s.id === fee.studentId);

  const handlePrint = () => {
    window.print();
  };

  const handleSendWhatsApp = () => {
    const text = `Olá, ${fee.studentName}! 📄 Segue a confirmação do seu *Recibo de Pagamento - Centro Musical EMES*:\n\n` +
      `• *Nº Recibo:* ${fee.receiptNumber || 'EMES-REC'}\n` +
      `• *Referência:* ${fee.monthReference}\n` +
      `• *Curso:* ${fee.courseName}\n` +
      `• *Valor Pago:* R$ ${fee.finalAmount.toFixed(2)}\n` +
      `• *Data de Pagamento:* ${fee.paidDate || 'Confirmado'}\n` +
      `• *Forma:* ${fee.paymentMethod || 'PIX'}\n\n` +
      `Agradecemos a confiança e dedicação aos estudos musicais no Centro Musical EMES! 🎶`;
    
    sendWhatsAppMessage(student?.phone || '', fee.studentName, text, student?.id);
  };

  return (
    <div id="receipt-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Recibo de Pagamento Oficial</h3>
              <p className="text-xs text-slate-500">Nº {fee.receiptNumber || 'EMES-REC-2026'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Receipt Body (Printable Area) */}
        <div id="printable-receipt-content" className="p-8 overflow-y-auto space-y-6 text-slate-800 bg-amber-50/20">
          {/* Header Receipt */}
          <div className="flex items-start justify-between border-b-2 border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Music className="w-6 h-6 text-amber-600" />
                <h1 className="text-lg font-bold text-slate-900 tracking-tight">{settings.schoolName}</h1>
              </div>
              <p className="text-xs text-slate-600 font-medium">{settings.tagline}</p>
              <p className="text-[11px] text-slate-500 mt-1">CNPJ: {settings.cnpj}</p>
              <p className="text-[11px] text-slate-500">{settings.address}, {settings.city}</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-bold uppercase tracking-wider">
                QUITADO
              </span>
              <p className="text-xs font-semibold text-slate-700 mt-2">Recibo: {fee.receiptNumber || 'EMES-001'}</p>
              <p className="text-[11px] text-slate-500">Emissão: {new Date().toLocaleDateString('pt-BR')}</p>
            </div>
          </div>

          {/* Amount Box */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Valor Recebido</span>
              <p className="text-2xl font-black text-slate-900">R$ {fee.finalAmount.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-500 block">Forma de Pagamento</span>
              <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md">
                {fee.paymentMethod || 'PIX'}
              </span>
            </div>
          </div>

          {/* Statement */}
          <div className="space-y-3 text-xs leading-relaxed text-slate-700 bg-white p-4 rounded-xl border border-slate-200">
            <p>
              Recebemos de <strong className="text-slate-900">{fee.studentName}</strong> {student?.document ? `(CPF: ${student.document})` : ''} a importância de <strong className="text-slate-900">R$ {fee.finalAmount.toFixed(2)}</strong> referente à mensalidade e prestação de serviços educacionais de música para o curso de <strong className="text-slate-900">{fee.courseName}</strong> (Mês de referência: <strong className="text-slate-900">{fee.monthReference}</strong>).
            </p>
            {fee.paidDate && (
              <p className="text-[11px] text-slate-500">
                Data do pagamento: <strong>{new Date(fee.paidDate).toLocaleDateString('pt-BR')}</strong>
              </p>
            )}
          </div>

          {/* Signatures & School Stamp */}
          <div className="pt-6 border-t border-dashed border-slate-300 grid grid-cols-2 gap-6 text-center text-xs">
            <div>
              <div className="h-10 flex items-end justify-center">
                <span className="font-serif italic text-slate-600">Centro Musical EMES</span>
              </div>
              <div className="border-t border-slate-400 pt-1">
                <p className="font-semibold text-slate-800">Administração Escolar</p>
                <p className="text-[10px] text-slate-500">Centro Musical EMES</p>
              </div>
            </div>
            <div>
              <div className="h-10"></div>
              <div className="border-t border-slate-400 pt-1">
                <p className="font-semibold text-slate-800">{fee.studentName}</p>
                <p className="text-[10px] text-slate-500">Aluno / Responsável Financeiro</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            id="receipt-btn-whatsapp"
            onClick={handleSendWhatsApp}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Enviar por WhatsApp</span>
          </button>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-200/60 rounded-lg transition-colors"
            >
              Fechar
            </button>
            <button
              id="receipt-btn-print"
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir Recibo</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

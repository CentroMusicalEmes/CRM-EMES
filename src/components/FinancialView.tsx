import React, { useState, useMemo } from 'react';
import { useSchool } from '../context/SchoolContext';
import { MonthlyFee, FinancialTransaction, PaymentMethod, TransactionType } from '../types';
import {
  CircleDollarSign,
  Plus,
  Receipt,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Calendar,
  Filter,
  Copy,
  Check,
  Building,
  ArrowUpRight,
  ArrowDownLeft,
} from 'lucide-react';

export const FinancialView: React.FC = () => {
  const {
    monthlyFees,
    transactions,
    settings,
    markFeeAsPaid,
    createMonthlyFee,
    addTransaction,
    setSelectedReceiptFee,
    students,
  } = useSchool();

  const [activeTab, setActiveTab] = useState<'fees' | 'transactions'>('fees');
  const [filterMonth, setFilterMonth] = useState<string>('2026-08');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddTransactionModal, setShowAddTransactionModal] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);

  // New Transaction Form State
  const [txDesc, setTxDesc] = useState('');
  const [txAmount, setTxAmount] = useState<number>(100);
  const [txType, setTxType] = useState<TransactionType>('expense');
  const [txCategory, setTxCategory] = useState<any>('Manutenção de Instrumentos');
  const [txMethod, setTxMethod] = useState<PaymentMethod>('PIX');

  // Calculations
  const filteredFees = useMemo(() => {
    return monthlyFees.filter(f => {
      const matchMonth = !filterMonth || f.monthReference === filterMonth;
      const matchStatus = filterStatus === 'all' || f.status === filterStatus;
      return matchMonth && matchStatus;
    });
  }, [monthlyFees, filterMonth, filterStatus]);

  const totalIncomes = transactions
    .filter(t => t.type === 'income' && t.status === 'paid')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense' && t.status === 'paid')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncomes - totalExpenses;

  const totalExpectedThisMonth = monthlyFees
    .filter(f => !filterMonth || f.monthReference === filterMonth)
    .reduce((acc, f) => acc + f.finalAmount, 0);

  const totalReceivedThisMonth = monthlyFees
    .filter(f => (!filterMonth || f.monthReference === filterMonth) && f.status === 'paid')
    .reduce((acc, f) => acc + f.finalAmount, 0);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(settings.pixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  const handleAddTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!txDesc.trim()) return;

    addTransaction({
      description: txDesc,
      amount: Number(txAmount) || 0,
      type: txType,
      category: txCategory,
      date: new Date().toISOString().slice(0, 10),
      status: 'paid',
      paymentMethod: txMethod,
      referenceMonth: filterMonth,
    });

    setTxDesc('');
    setTxAmount(100);
    setShowAddTransactionModal(false);
  };

  return (
    <div id="financial-view" className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <CircleDollarSign className="w-5 h-5 text-amber-600" />
            <span>Financeiro & Mensalidades</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Fluxo de caixa, controle de recebimento de mensalidades, emissão de recibos e cobrança
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setShowAddTransactionModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Lançar Despesa / Receita</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Incomes */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold uppercase">
            <span>Receitas Realizadas</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">
            R$ {totalIncomes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">Mensalidades e materiais quitados</p>
        </div>

        {/* Total Expenses */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold uppercase">
            <span>Despesas Pagas</span>
            <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2">
            R$ {totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-[11px] text-slate-500 font-medium mt-1">Aluguel, luz, manutenção e repasses</p>
        </div>

        {/* Cash Balance */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold uppercase">
            <span>Saldo Líquido</span>
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className={`text-2xl font-black mt-2 ${balance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-[11px] text-slate-500 font-medium mt-1">Fluxo operacional líquido</p>
        </div>

        {/* PIX Quick Box */}
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">Chave PIX da Escola</span>
            <p className="font-bold text-xs truncate mt-1">{settings.pixKey}</p>
          </div>
          <button
            onClick={handleCopyPix}
            className="mt-3 flex items-center justify-center gap-1.5 py-1.5 px-3 bg-slate-950 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            {copiedPix ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedPix ? 'Copiado!' : 'Copiar Chave PIX'}</span>
          </button>
        </div>
      </div>

      {/* Sub tabs: Mensalidades vs Livro Caixa */}
      <div className="flex border-b border-slate-200 gap-2">
        <button
          onClick={() => setActiveTab('fees')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${
            activeTab === 'fees'
              ? 'border-amber-500 text-amber-600 bg-white rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Mensalidades dos Alunos ({monthlyFees.length})
        </button>

        <button
          onClick={() => setActiveTab('transactions')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${
            activeTab === 'transactions'
              ? 'border-amber-500 text-amber-600 bg-white rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Livro Caixa & Lançamentos ({transactions.length})
        </button>
      </div>

      {/* View: Mensalidades */}
      {activeTab === 'fees' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <select
                value={filterMonth}
                onChange={e => setFilterMonth(e.target.value)}
                className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-none"
              >
                <option value="2026-08">Mês: Agosto/2026</option>
                <option value="2026-07">Mês: Julho/2026</option>
                <option value="2026-09">Mês: Setembro/2026</option>
              </select>

              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
                className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-none"
              >
                <option value="all">Todos os Status</option>
                <option value="paid">Pagas</option>
                <option value="pending">Pendentes</option>
                <option value="overdue">Vencidas</option>
              </select>
            </div>

            <div className="text-xs text-slate-600 font-medium">
              Recebido: <strong className="text-emerald-700">R$ {totalReceivedThisMonth.toFixed(2)}</strong> de R$ {totalExpectedThisMonth.toFixed(2)}
            </div>
          </div>

          {/* Table List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3.5">Aluno / Curso</th>
                    <th className="p-3.5">Referência</th>
                    <th className="p-3.5">Vencimento</th>
                    <th className="p-3.5">Valor (R$)</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Ações & Recibo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredFees.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400">
                        Nenhuma mensalidade encontrada com os filtros selecionados.
                      </td>
                    </tr>
                  ) : (
                    filteredFees.map(fee => (
                      <tr key={fee.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-3.5">
                          <p className="font-bold text-slate-900">{fee.studentName}</p>
                          <p className="text-[11px] text-slate-500">{fee.courseName}</p>
                        </td>
                        <td className="p-3.5 font-medium text-slate-700">{fee.monthReference}</td>
                        <td className="p-3.5 font-medium text-slate-700">
                          {new Date(fee.dueDate).toLocaleDateString('pt-BR')}
                        </td>
                        <td className="p-3.5 font-bold text-slate-900">R$ {fee.finalAmount.toFixed(2)}</td>
                        <td className="p-3.5">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                              fee.status === 'paid'
                                ? 'bg-emerald-100 text-emerald-800'
                                : fee.status === 'overdue'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {fee.status === 'paid' ? 'Pago' : fee.status === 'overdue' ? 'Vencido' : 'Pendente'}
                          </span>
                        </td>
                        <td className="p-3.5 text-right space-x-2">
                          {fee.status === 'paid' ? (
                            <button
                              onClick={() => setSelectedReceiptFee(fee)}
                              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs inline-flex items-center gap-1"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                              <span>Recibo Oficial</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => markFeeAsPaid(fee.id, 'PIX')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg text-xs inline-flex items-center gap-1 shadow-sm"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Baixa (PIX)</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* View: Livro Caixa */}
      {activeTab === 'transactions' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3.5">Data</th>
                  <th className="p-3.5">Descrição</th>
                  <th className="p-3.5">Categoria</th>
                  <th className="p-3.5">Forma</th>
                  <th className="p-3.5 text-right">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-medium text-slate-600">
                      {new Date(tx.date).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="p-3.5 font-semibold text-slate-900">{tx.description}</td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[10px] font-medium">
                        {tx.category}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-600">{tx.paymentMethod}</td>
                    <td className="p-3.5 text-right font-bold">
                      <span className={tx.type === 'income' ? 'text-emerald-700' : 'text-rose-700'}>
                        {tx.type === 'income' ? '+ ' : '- '}
                        R$ {tx.amount.toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal: Add Transaction */}
      {showAddTransactionModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 p-6 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-slate-900">Lançar Transação Financeira</h3>
            <form onSubmit={handleAddTxSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Tipo de Lançamento</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTxType('expense')}
                    className={`py-2 rounded-lg font-bold ${
                      txType === 'expense'
                        ? 'bg-rose-100 text-rose-800 border-2 border-rose-300'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    Despesa (-)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTxType('income')}
                    className={`py-2 rounded-lg font-bold ${
                      txType === 'income'
                        ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-300'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    Receita (+)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Descrição</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Compra de encordoamentos D'Addario"
                  value={txDesc}
                  onChange={e => setTxDesc(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Valor (R$)</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    value={txAmount}
                    onChange={e => setTxAmount(Number(e.target.value))}
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">Forma de Pagamento</label>
                  <select
                    value={txMethod}
                    onChange={e => setTxMethod(e.target.value as PaymentMethod)}
                    className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
                  >
                    <option value="PIX">PIX</option>
                    <option value="Boleto">Boleto</option>
                    <option value="Cartão de Crédito">Cartão de Crédito</option>
                    <option value="Cartão de Débito">Cartão de Débito</option>
                    <option value="Dinheiro">Dinheiro</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddTransactionModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-slate-900 text-white hover:bg-slate-800 font-bold rounded-lg"
                >
                  Confirmar Lançamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

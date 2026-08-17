import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { Building, Settings, Save, Check, Plus, Trash2, Key, RefreshCw } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { settings, updateSettings, rooms, addRoom, deleteRoom } = useSchool();

  const [schoolName, setSchoolName] = useState(settings.schoolName);
  const [cnpj, setCnpj] = useState(settings.cnpj);
  const [phone, setPhone] = useState(settings.phone);
  const [address, setAddress] = useState(settings.address);
  const [pixKey, setPixKey] = useState(settings.pixKey);
  const [defaultFee, setDefaultFee] = useState(settings.defaultMonthlyFee);
  const [whatsappTemplate, setWhatsappTemplate] = useState(settings.whatsappReminderTemplate);
  const [saved, setSaved] = useState(false);

  // New room modal
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomCapacity, setNewRoomCapacity] = useState(3);
  const [newRoomEquip, setNewRoomEquip] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      schoolName,
      cnpj,
      phone,
      address,
      pixKey,
      defaultMonthlyFee: Number(defaultFee) || 280,
      whatsappReminderTemplate: whatsappTemplate,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleAddRoomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;

    addRoom({
      name: newRoomName,
      capacity: Number(newRoomCapacity) || 2,
      equipment: newRoomEquip.split(',').map(s => s.trim()).filter(Boolean),
      color: '#0284c7',
    });

    setNewRoomName('');
    setNewRoomEquip('');
  };

  return (
    <div id="settings-view" className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Settings className="w-5 h-5 text-amber-600" />
          <span>Configurações do Centro Musical EMES</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Dados cadastrais da instituição, chave PIX para cobranças, salas acústicas e integração de IA
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* School Info Box */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <h2 className="font-bold text-slate-900 uppercase tracking-wider text-xs border-b border-slate-100 pb-2">
            1. Dados Institucionais & Contato
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Nome da Escola</label>
              <input
                type="text"
                value={schoolName}
                onChange={e => setSchoolName(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-600 mb-1">CNPJ</label>
              <input
                type="text"
                value={cnpj}
                onChange={e => setCnpj(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-600 mb-1">Telefone / WhatsApp Oficial</label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-600 mb-1">Endereço Completo</label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Finance & PIX Box */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <h2 className="font-bold text-slate-900 uppercase tracking-wider text-xs border-b border-slate-100 pb-2">
            2. Configurações Financeiras & PIX
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-slate-600 mb-1">Chave PIX Oficial da Escola</label>
              <input
                type="text"
                value={pixKey}
                onChange={e => setPixKey(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-600 mb-1">Valor de Mensalidade Base (R$)</label>
              <input
                type="number"
                value={defaultFee}
                onChange={e => setDefaultFee(Number(e.target.value))}
                className="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:border-amber-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-medium text-slate-600 mb-1">Modelo de Mensagem de Cobrança / Lembrete</label>
              <textarea
                rows={3}
                value={whatsappTemplate}
                onChange={e => setWhatsappTemplate(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:border-amber-500 leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-end gap-3">
          {saved && (
            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
              <Check className="w-4 h-4" /> Configurações salvas com sucesso!
            </span>
          )}

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Alterações</span>
          </button>
        </div>
      </form>

      {/* Rooms Acoustic Management */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
        <h2 className="font-bold text-slate-900 uppercase tracking-wider text-xs border-b border-slate-100 pb-2 flex items-center gap-2">
          <Building className="w-4 h-4 text-amber-600" />
          <span>3. Gerenciamento de Salas Acústicas ({rooms.length})</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {rooms.map(room => (
            <div key={room.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex items-start justify-between">
                <span className="font-bold text-slate-900">{room.name}</span>
                <button
                  onClick={() => {
                    if (confirm(`Remover a sala ${room.name}?`)) deleteRoom(room.id);
                  }}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-[11px] text-slate-500">Capacidade: {room.capacity} alunos/vez</p>
              <div className="flex flex-wrap gap-1">
                {room.equipment.map((eq, i) => (
                  <span key={i} className="px-1.5 py-0.5 bg-white border border-slate-200 text-slate-600 rounded text-[9px]">
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Add Room Mini-Form */}
        <form onSubmit={handleAddRoomSubmit} className="pt-3 border-t border-slate-100 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[160px]">
            <label className="block text-[11px] text-slate-600 mb-1">Nome da Nova Sala</label>
            <input
              type="text"
              placeholder="Ex: Sala 5 - Metais & Sopros"
              value={newRoomName}
              onChange={e => setNewRoomName(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none"
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] text-slate-600 mb-1">Equipamentos (separar por vírgula)</label>
            <input
              type="text"
              placeholder="Saxofone, Estantes, Isolamento Duplo"
              value={newRoomEquip}
              onChange={e => setNewRoomEquip(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs"
          >
            + Adicionar Sala
          </button>
        </form>
      </div>
    </div>
  );
};

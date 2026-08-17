import React, { useState } from "react";
import {
  MessageSquare,
  Send,
  Sparkles,
  Paperclip,
  CheckCheck,
  Search,
  User,
  Users,
  Music,
  Plus,
  Phone,
  ShieldCheck,
  RefreshCw,
  Sliders,
} from "lucide-react";
import { useSchool } from "../context/SchoolContext";
import { WhatsAppTemplate } from "../types";

export const WhatsAppView: React.FC = () => {
  const {
    students,
    responsibles,
    leads,
    whatsAppTemplates,
    sendWhatsAppMessage,
    callAiMessagePolisher,
    pushNotification,
    settings,
  } = useSchool();

  // Combine contacts
  const contacts = [
    ...students.map((s) => ({
      id: s.id,
      name: s.name,
      phone: s.responsiblePhone || s.phone || "(11) 99999-9999",
      role: `Aluno (${s.courseName})`,
      avatar: s.avatar,
      type: "aluno" as const,
    })),
    ...responsibles.map((r) => ({
      id: r.id,
      name: r.name,
      phone: r.phone,
      role: `Responsável (${r.relationship})`,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
      type: "responsavel" as const,
    })),
    ...leads.map((l) => ({
      id: l.id,
      name: l.name,
      phone: l.phone,
      role: `Lead CRM (${l.interestCourse})`,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      type: "lead" as const,
    })),
  ];

  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [searchContact, setSearchContact] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);

  // Live chat messages simulation
  const [chatLogs, setChatLogs] = useState<Record<string, Array<{ id: string; text: string; sender: "me" | "contact"; time: string }>>>({
    [contacts[0]?.id || "default"]: [
      { id: "1", text: "Olá! Como estão os preparativos para o recital?", sender: "contact", time: "10:14" },
      { id: "2", text: "Olá! Estamos ensaiando bastante as peças no cronograma.", sender: "me", time: "10:16" },
    ],
  });

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchContact.toLowerCase()) ||
      c.phone.includes(searchContact) ||
      c.role.toLowerCase().includes(searchContact.toLowerCase())
  );

  const handleApplyTemplate = (tpl: WhatsAppTemplate) => {
    let text = tpl.content || tpl.message || "";
    text = text.replace(/{nome_aluno}/g, selectedContact.name);
    text = text.replace(/{nome_responsavel}/g, selectedContact.name);
    text = text.replace(/{curso}/g, "Música");
    text = text.replace(/{chave_pix}/g, settings.pixKey);
    text = text.replace(/{valor}/g, "350,00");
    text = text.replace(/{escola}/g, settings.schoolName);
    text = text.replace(/{data}/g, new Date().toLocaleDateString("pt-BR"));
    setMessageInput(text);
  };

  const handlePolishWithAi = async () => {
    if (!messageInput.trim()) return;
    setLoadingAi(true);
    const polished = await callAiMessagePolisher(messageInput, "cordial_persuasivo");
    setMessageInput(polished);
    setLoadingAi(false);
    pushNotification("success", "Mensagem aprimorada com IA Gemini!");
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    sendWhatsAppMessage(selectedContact.phone, selectedContact.name, messageInput);

    // Update live chat log
    const newMsg = {
      id: `msg-${Date.now()}`,
      text: messageInput,
      sender: "me" as const,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatLogs((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), newMsg],
    }));

    setMessageInput("");
    pushNotification("success", `Mensagem enviada para ${selectedContact.name}!`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-600" />
            Central de WhatsApp & Mensagens
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Canal de atendimento unificado, disparos inteligentes e modelos de mensagens oficiais.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Instância Baileys Conectada</span>
          </div>
        </div>
      </div>

      {/* Main Chat Hub Container */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs h-[640px] flex overflow-hidden">
        {/* Left Col: Contact List */}
        <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50/50 shrink-0">
          {/* Search Contacts */}
          <div className="p-3 border-b border-slate-200 bg-white">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchContact}
                onChange={(e) => setSearchContact(e.target.value)}
                placeholder="Buscar conversa..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:bg-white"
              />
            </div>
          </div>

          {/* Contact Items */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 custom-scrollbar">
            {filteredContacts.map((c) => {
              const isSelected = selectedContact.id === c.id;

              return (
                <button
                  key={`${c.type}-${c.id}`}
                  onClick={() => setSelectedContact(c)}
                  className={`w-full p-3 text-left flex items-center gap-3 transition-colors cursor-pointer ${
                    isSelected ? "bg-indigo-50/80 text-indigo-900 border-l-4 border-indigo-600" : "hover:bg-slate-100"
                  }`}
                >
                  <img src={c.avatar} alt={c.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900 truncate">{c.name}</span>
                      <span className="text-[10px] text-slate-400">Hoje</span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">{c.role}</p>
                    <p className="text-[10px] text-emerald-600 font-medium">{c.phone}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Col: Active Chat Window */}
        <div className="flex-1 flex flex-col bg-slate-100/40">
          {/* Chat Header */}
          <div className="p-3.5 bg-white border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={selectedContact.avatar}
                alt={selectedContact.name}
                className="w-9 h-9 rounded-xl object-cover border border-slate-200"
              />
              <div>
                <h3 className="font-bold text-xs text-slate-900">{selectedContact.name}</h3>
                <p className="text-[11px] text-emerald-600 font-medium">{selectedContact.phone} • Online</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold">
                {selectedContact.role}
              </span>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
            {(chatLogs[selectedContact.id] || []).map((msg) => {
              const isMe = msg.sender === "me";

              return (
                <div
                  key={msg.id}
                  className={`flex ${isMe ? "justify-end" : "justify-start"} animate-in fade-in duration-100`}
                >
                  <div
                    className={`max-w-md p-3 rounded-2xl text-xs space-y-1 shadow-2xs ${
                      isMe
                        ? "bg-emerald-600 text-white rounded-br-xs"
                        : "bg-white text-slate-800 border border-slate-200 rounded-bl-xs"
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <div
                      className={`text-[9px] flex items-center justify-end gap-1 ${
                        isMe ? "text-emerald-100" : "text-slate-400"
                      }`}
                    >
                      <span>{msg.time}</span>
                      {isMe && <CheckCheck className="w-3 h-3 text-emerald-200" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Templates Bar */}
          <div className="p-2 bg-white border-t border-slate-200 flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 shrink-0">
              Modelos Rápidos:
            </span>
            {whatsAppTemplates.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => handleApplyTemplate(tpl)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
              >
                {tpl.title}
              </button>
            ))}
          </div>

          {/* Message Input & AI Polisher */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-200 space-y-2">
            <div className="relative">
              <textarea
                rows={2}
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder={`Escreva uma mensagem para ${selectedContact.name}...`}
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white resize-none"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handlePolishWithAi}
                disabled={loadingAi || !messageInput.trim()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-50 to-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold cursor-pointer disabled:opacity-50 transition-all"
              >
                <Sparkles className={`w-3.5 h-3.5 text-purple-600 ${loadingAi ? "animate-spin" : ""}`} />
                <span>{loadingAi ? "Aprimorando..." : "Polir com IA Gemini"}</span>
              </button>

              <button
                type="submit"
                disabled={!messageInput.trim()}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer disabled:opacity-50 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enviar</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

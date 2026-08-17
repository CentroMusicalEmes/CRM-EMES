import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Student,
  Professor,
  Course,
  Room,
  LessonSchedule,
  MonthlyFee,
  FinancialTransaction,
  Lead,
  LeadStage,
  WhatsAppTemplate,
  CommunicationMessage,
  SchoolSettings,
  MenuTab,
  AttendanceStatus,
} from '../types';
import {
  initialSchoolSettings,
  initialRooms,
  initialCourses,
  initialProfessors,
  initialStudents,
  initialSchedules,
  initialMonthlyFees,
  initialTransactions,
  initialLeads,
  initialWhatsAppTemplates,
  initialMessages,
} from '../data/initialData';
import { generateAiResponse } from '../services/geminiService';

interface SchoolContextType {
  activeTab: MenuTab;
  setActiveTab: (tab: MenuTab) => void;
  currentView: MenuTab;
  setCurrentView: (tab: MenuTab) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  
  // Entities
  settings: SchoolSettings;
  updateSettings: (newSettings: Partial<SchoolSettings>) => void;
  
  students: Student[];
  selectedStudent: Student | null;
  setSelectedStudent: (student: Student | null) => void;
  addStudent: (student: Omit<Student, 'id'>) => Student;
  updateStudent: (id: string, data: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  
  professors: Professor[];
  addProfessor: (professor: Omit<Professor, 'id'>) => Professor;
  updateProfessor: (id: string, data: Partial<Professor>) => void;
  deleteProfessor: (id: string) => void;
  
  courses: Course[];
  addCourse: (course: Omit<Course, 'id'>) => Course;
  updateCourse: (id: string, data: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  
  rooms: Room[];
  addRoom: (room: Omit<Room, 'id'>) => Room;
  updateRoom: (id: string, data: Partial<Room>) => void;
  
  schedules: LessonSchedule[];
  addSchedule: (schedule: Omit<LessonSchedule, 'id'>) => LessonSchedule;
  updateScheduleStatus: (id: string, status: AttendanceStatus, notes?: string) => void;
  deleteSchedule: (id: string) => void;
  
  monthlyFees: MonthlyFee[];
  markFeeAsPaid: (feeId: string, paymentMethod: any, paidDate?: string) => void;
  createMonthlyFee: (fee: Omit<MonthlyFee, 'id'>) => MonthlyFee;
  
  transactions: FinancialTransaction[];
  addTransaction: (tx: Omit<FinancialTransaction, 'id'>) => FinancialTransaction;
  deleteTransaction: (id: string) => void;
  
  leads: Lead[];
  addLead: (leadData: Partial<Lead>) => Lead;
  updateLead: (id: string, data: Partial<Lead>) => void;
  updateLeadStage: (id: string, stage: LeadStage) => void;
  convertLeadToStudent: (leadOrId: string | Lead, options?: { courseId?: string; professorId?: string }) => Student | null;
  deleteLead: (id: string) => void;
  
  whatsAppTemplates: WhatsAppTemplate[];
  addTemplate: (tpl: Omit<WhatsAppTemplate, 'id'>) => void;
  updateTemplate: (id: string, data: Partial<WhatsAppTemplate>) => void;
  deleteTemplate: (id: string) => void;
  
  messages: CommunicationMessage[];
  sendWhatsAppMessage: (recipientPhone: string, recipientName: string, text: string, relatedStudentId?: string) => void;
  
  // Selected receipt for printing/viewing
  selectedReceiptFee: MonthlyFee | null;
  setSelectedReceiptFee: (fee: MonthlyFee | null) => void;
  
  // Gemini AI calls
  callAiStudentSummary: (student: Student) => Promise<string>;
  callAiGenerateMessage: (type: string, contextData: any, tone?: string) => Promise<string>;
  callAiLeadResponse: (leadNameOrInfo: string | Partial<Lead>, courseOrMessage?: string, stageOrCourse?: string, notes?: string) => Promise<string>;
  callAiChurnAnalysis: () => Promise<string>;
  callAiMarketingContent: (campaignTopic: string, targetAudience?: string, platform?: string) => Promise<string>;
  callAiMarketingPost: (topic: string, audience?: string, channel?: string) => Promise<string>;
  callAiPedagogicalPlan: (studentName: string, instrument: string, currentLevel: string, musicalTastes?: string, goals?: string) => Promise<string>;
  callAiMessagePolisher: (rawText: string, tone?: string) => Promise<string>;
  
  // Reset & Backup
  resetAllData: () => void;
  exportDataJson: () => string;
  importDataJson: (jsonData: string) => boolean;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

const LOCAL_STORAGE_PREFIX = 'emes_music_school_';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_PREFIX + key);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn(`Failed to load ${key} from localStorage:`, e);
  }
  return fallback;
}

function saveToStorage<T>(key: string, data: T) {
  try {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + key, JSON.stringify(data));
  } catch (e) {
    console.warn(`Failed to save ${key} to localStorage:`, e);
  }
}

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<MenuTab>('dashboard');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  const [settings, setSettings] = useState<SchoolSettings>(() =>
    loadFromStorage('settings', initialSchoolSettings)
  );
  const [students, setStudents] = useState<Student[]>(() =>
    loadFromStorage('students', initialStudents)
  );
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  
  const [professors, setProfessors] = useState<Professor[]>(() =>
    loadFromStorage('professors', initialProfessors)
  );
  const [courses, setCourses] = useState<Course[]>(() =>
    loadFromStorage('courses', initialCourses)
  );
  const [rooms, setRooms] = useState<Room[]>(() =>
    loadFromStorage('rooms', initialRooms)
  );
  const [schedules, setSchedules] = useState<LessonSchedule[]>(() =>
    loadFromStorage('schedules', initialSchedules)
  );
  const [monthlyFees, setMonthlyFees] = useState<MonthlyFee[]>(() =>
    loadFromStorage('monthly_fees', initialMonthlyFees)
  );
  const [transactions, setTransactions] = useState<FinancialTransaction[]>(() =>
    loadFromStorage('transactions', initialTransactions)
  );
  const [leads, setLeads] = useState<Lead[]>(() =>
    loadFromStorage('leads', initialLeads)
  );
  const [whatsAppTemplates, setWhatsAppTemplates] = useState<WhatsAppTemplate[]>(() =>
    loadFromStorage('whatsapp_templates', initialWhatsAppTemplates)
  );
  const [messages, setMessages] = useState<CommunicationMessage[]>(() =>
    loadFromStorage('messages', initialMessages)
  );
  const [selectedReceiptFee, setSelectedReceiptFee] = useState<MonthlyFee | null>(null);

  // Sync to localStorage
  useEffect(() => saveToStorage('settings', settings), [settings]);
  useEffect(() => saveToStorage('students', students), [students]);
  useEffect(() => saveToStorage('professors', professors), [professors]);
  useEffect(() => saveToStorage('courses', courses), [courses]);
  useEffect(() => saveToStorage('rooms', rooms), [rooms]);
  useEffect(() => saveToStorage('schedules', schedules), [schedules]);
  useEffect(() => saveToStorage('monthly_fees', monthlyFees), [monthlyFees]);
  useEffect(() => saveToStorage('transactions', transactions), [transactions]);
  useEffect(() => saveToStorage('leads', leads), [leads]);
  useEffect(() => saveToStorage('whatsapp_templates', whatsAppTemplates), [whatsAppTemplates]);
  useEffect(() => saveToStorage('messages', messages), [messages]);

  // Methods
  const updateSettings = (newSettings: Partial<SchoolSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const addStudent = (data: Omit<Student, 'id'>): Student => {
    const newId = `std-${Date.now()}`;
    const newStudent: Student = { ...data, id: newId };
    setStudents(prev => [newStudent, ...prev]);

    // Create current month fee
    const currentMonth = new Date().toISOString().slice(0, 7);
    const dueDate = `${currentMonth}-${String(newStudent.dueDay || 10).padStart(2, '0')}`;
    const newFee: MonthlyFee = {
      id: `fee-${Date.now()}`,
      studentId: newId,
      studentName: newStudent.name,
      courseName: newStudent.courseName,
      monthReference: currentMonth,
      dueDate,
      amount: newStudent.monthlyFee,
      discount: 0,
      finalAmount: newStudent.monthlyFee,
      status: 'pending',
    };
    setMonthlyFees(prev => [newFee, ...prev]);

    return newStudent;
  };

  const updateStudent = (id: string, data: Partial<Student>) => {
    setStudents(prev =>
      prev.map(s => (s.id === id ? { ...s, ...data } : s))
    );
    if (selectedStudent && selectedStudent.id === id) {
      setSelectedStudent(prev => (prev ? { ...prev, ...data } : null));
    }
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    if (selectedStudent?.id === id) {
      setSelectedStudent(null);
    }
  };

  const addProfessor = (data: Omit<Professor, 'id'>): Professor => {
    const newProf: Professor = { ...data, id: `prof-${Date.now()}` };
    setProfessors(prev => [...prev, newProf]);
    return newProf;
  };

  const updateProfessor = (id: string, data: Partial<Professor>) => {
    setProfessors(prev =>
      prev.map(p => (p.id === id ? { ...p, ...data } : p))
    );
  };

  const deleteProfessor = (id: string) => {
    setProfessors(prev => prev.filter(p => p.id !== id));
  };

  const addCourse = (data: Omit<Course, 'id'>): Course => {
    const newCourse: Course = { ...data, id: `course-${Date.now()}` };
    setCourses(prev => [...prev, newCourse]);
    return newCourse;
  };

  const updateCourse = (id: string, data: Partial<Course>) => {
    setCourses(prev =>
      prev.map(c => (c.id === id ? { ...c, ...data } : c))
    );
  };

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const addRoom = (data: Omit<Room, 'id'>): Room => {
    const newRoom: Room = { ...data, id: `room-${Date.now()}` };
    setRooms(prev => [...prev, newRoom]);
    return newRoom;
  };

  const updateRoom = (id: string, data: Partial<Room>) => {
    setRooms(prev =>
      prev.map(r => (r.id === id ? { ...r, ...data } : r))
    );
  };

  const addSchedule = (data: Omit<LessonSchedule, 'id'>): LessonSchedule => {
    const newSchedule: LessonSchedule = { ...data, id: `sch-${Date.now()}` };
    setSchedules(prev => [newSchedule, ...prev]);
    return newSchedule;
  };

  const updateScheduleStatus = (id: string, status: AttendanceStatus, notes?: string) => {
    setSchedules(prev =>
      prev.map(s => (s.id === id ? { ...s, status, ...(notes ? { lessonNotes: notes } : {}) } : s))
    );
  };

  const deleteSchedule = (id: string) => {
    setSchedules(prev => prev.filter(s => s.id !== id));
  };

  const markFeeAsPaid = (feeId: string, paymentMethod: any, paidDate = new Date().toISOString().slice(0, 10)) => {
    let targetFee: MonthlyFee | null = null;
    setMonthlyFees(prev =>
      prev.map(f => {
        if (f.id === feeId) {
          const updated: MonthlyFee = {
            ...f,
            status: 'paid',
            paidDate,
            paymentMethod,
            receiptNumber: `EMES-REC-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(100 + Math.random() * 900)}`,
          };
          targetFee = updated;
          return updated;
        }
        return f;
      })
    );

    if (targetFee) {
      const fee = targetFee as MonthlyFee;
      // Add income transaction
      const newTx: FinancialTransaction = {
        id: `tx-${Date.now()}`,
        description: `Mensalidade ${fee.monthReference} - ${fee.studentName} (${fee.courseName})`,
        amount: fee.finalAmount,
        type: 'income',
        category: 'Mensalidade',
        date: paidDate,
        status: 'paid',
        paymentMethod: paymentMethod || 'PIX',
        studentId: fee.studentId,
        studentName: fee.studentName,
        referenceMonth: fee.monthReference,
      };
      setTransactions(prev => [newTx, ...prev]);
      
      // Update student defaulting status if needed
      setStudents(prev =>
        prev.map(s => {
          if (s.id === fee.studentId && s.status === 'defaulting') {
            return { ...s, status: 'active' };
          }
          return s;
        })
      );
    }
  };

  const createMonthlyFee = (data: Omit<MonthlyFee, 'id'>): MonthlyFee => {
    const newFee: MonthlyFee = { ...data, id: `fee-${Date.now()}` };
    setMonthlyFees(prev => [newFee, ...prev]);
    return newFee;
  };

  const addTransaction = (data: Omit<FinancialTransaction, 'id'>): FinancialTransaction => {
    const newTx: FinancialTransaction = { ...data, id: `tx-${Date.now()}` };
    setTransactions(prev => [newTx, ...prev]);
    return newTx;
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addLead = (leadData: Partial<Lead>): Lead => {
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: leadData.name || 'Novo Lead',
      phone: leadData.phone || '',
      email: leadData.email,
      instrumentInterest: leadData.instrumentInterest || leadData.interestCourse || 'Piano & Teclado',
      interestCourse: leadData.interestCourse || leadData.instrumentInterest || 'Piano & Teclado',
      age: leadData.age,
      experienceLevel: leadData.experienceLevel || 'Iniciante',
      stage: leadData.stage || 'new',
      source: leadData.source || 'Instagram',
      notes: leadData.notes || '',
      createdAt: new Date().toISOString().slice(0, 10),
      lastContactDate: new Date().toISOString().slice(0, 10),
      estimatedValue: leadData.estimatedValue || 280,
    };
    setLeads(prev => [newLead, ...prev]);
    return newLead;
  };

  const updateLead = (id: string, data: Partial<Lead>) => {
    setLeads(prev => prev.map(l => (l.id === id ? { ...l, ...data } : l)));
  };

  const updateLeadStage = (id: string, stage: LeadStage) => {
    setLeads(prev =>
      prev.map(l => (l.id === id ? { ...l, stage, lastContactDate: new Date().toISOString().slice(0, 10) } : l))
    );
  };

  const convertLeadToStudent = (
    leadOrId: string | Lead,
    options?: { courseId?: string; professorId?: string }
  ): Student | null => {
    const leadId = typeof leadOrId === 'string' ? leadOrId : leadOrId.id;
    const lead = leads.find(l => l.id === leadId) || (typeof leadOrId === 'object' ? leadOrId : null);
    if (!lead) return null;

    const matchedCourse =
      courses.find(c => c.id === options?.courseId) ||
      courses.find(c => c.name.toLowerCase().includes((lead.interestCourse || lead.instrumentInterest || '').toLowerCase())) ||
      courses[0];

    const matchedProf =
      professors.find(p => p.id === options?.professorId) ||
      professors.find(p => p.instruments.some(inst => inst.toLowerCase().includes((lead.instrumentInterest || '').toLowerCase()))) ||
      professors[0];

    const newStudentData: Omit<Student, 'id'> = {
      name: lead.name,
      email: lead.email || `${lead.name.toLowerCase().replace(/\s+/g, '.')}@email.com`,
      phone: lead.phone,
      courseId: matchedCourse?.id || 'course-piano',
      courseName: matchedCourse?.name || 'Piano & Teclado',
      instrument: lead.instrumentInterest || 'Piano',
      level: 'Iniciante',
      professorId: matchedProf?.id || 'prof-1',
      professorName: matchedProf?.name || 'Prof. Carlos Eduardo Mendes',
      dayOfWeek: 'Segunda',
      timeSlot: '15:00 - 16:00',
      roomId: 'room-1',
      status: 'active',
      monthlyFee: matchedCourse?.defaultMonthlyFee || 280,
      dueDay: 10,
      enrollmentDate: new Date().toISOString().slice(0, 10),
      notes: `Convertido a partir do Lead em ${new Date().toLocaleDateString('pt-BR')}. Notas de interesse: ${lead.notes || 'N/A'}`,
      attendanceRate: 100,
    };

    const created = addStudent(newStudentData);
    updateLeadStage(lead.id, 'won');
    return created;
  };

  const deleteLead = (id: string) => {
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  const addTemplate = (tpl: Omit<WhatsAppTemplate, 'id'>) => {
    const newTpl: WhatsAppTemplate = { ...tpl, id: `tpl-${Date.now()}` };
    setWhatsAppTemplates(prev => [...prev, newTpl]);
  };

  const updateTemplate = (id: string, data: Partial<WhatsAppTemplate>) => {
    setWhatsAppTemplates(prev =>
      prev.map(t => (t.id === id ? { ...t, ...data } : t))
    );
  };

  const deleteTemplate = (id: string) => {
    setWhatsAppTemplates(prev => prev.filter(t => t.id !== id));
  };

  const sendWhatsAppMessage = (
    recipientPhone: string,
    recipientName: string,
    text: string,
    relatedStudentId?: string
  ) => {
    const newMsg: CommunicationMessage = {
      id: `msg-${Date.now()}`,
      recipientPhone,
      recipientName,
      relatedStudentId,
      text,
      timestamp: new Date().toISOString(),
      status: 'sent',
      channel: 'whatsapp',
    };
    setMessages(prev => [newMsg, ...prev]);

    // Open WhatsApp Web/App cleanly in background/new window
    const cleanPhone = recipientPhone.replace(/\D/g, '');
    const phoneWithCountry = cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`;
    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/${phoneWithCountry}?text=${encodedText}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // AI Methods with Gemini
  const callAiStudentSummary = async (student: Student): Promise<string> => {
    return generateAiResponse({
      prompt: `Gere um resumo pedagógico e comportamental para o aluno ${student.name}. Instrumento: ${student.instrument}, Nível: ${student.level}, Curso: ${student.courseName}, Metas: ${student.musicalGoals || 'Desenvolvimento geral'}, Repertório: ${student.currentRepertoire?.join(', ') || 'Nenhum informado'}. Notas do professor: ${student.notes || 'Nenhuma'}.`,
      systemInstruction: 'Você é o coordenador pedagógico sênior do Centro Musical EMES. Gere um relatório acolhedor, profissional e com orientações práticas para a próxima aula.',
      taskType: 'pedagogical',
    });
  };

  const callAiGenerateMessage = async (type: string, contextData: any, tone: string = 'acolhedor e profissional'): Promise<string> => {
    return generateAiResponse({
      prompt: `Crie uma mensagem de WhatsApp para escola de música Centro Musical EMES. Tipo: ${type}. Tom: ${tone}. Dados de contexto: ${JSON.stringify(contextData)}`,
      systemInstruction: 'Você é o assistente virtual do Centro Musical EMES. Escreva mensagens amigáveis, claras e com emojis musicais discretos.',
      taskType: 'crm_lead',
    });
  };

  const callAiLeadResponse = async (
    leadNameOrInfo: string | Partial<Lead>,
    courseOrMessage?: string,
    stageOrCourse?: string,
    notes?: string
  ): Promise<string> => {
    const leadName = typeof leadNameOrInfo === 'string' ? leadNameOrInfo : leadNameOrInfo.name || 'Interessado';
    const course = typeof leadNameOrInfo === 'object' ? (leadNameOrInfo.interestCourse || leadNameOrInfo.instrumentInterest) : courseOrMessage;
    const stage = typeof leadNameOrInfo === 'object' ? leadNameOrInfo.stage : stageOrCourse;
    const leadNotes = typeof leadNameOrInfo === 'object' ? leadNameOrInfo.notes : notes;

    return generateAiResponse({
      prompt: `Lead Nome: ${leadName}, Curso de Interesse: ${course || 'Música'}, Etapa do Funil: ${stage || 'Novo Contato'}, Observações/Dúvida: ${leadNotes || 'Gostaria de saber valores e horários'}. Escola: Centro Musical EMES (Vila Madalena, SP).`,
      systemInstruction: 'Você é o consultor de matrículas do Centro Musical EMES. Escreva uma resposta de WhatsApp persuasiva, amigável e convidativa para agendar uma aula experimental gratuita.',
      taskType: 'crm_lead',
    });
  };

  const callAiChurnAnalysis = async (): Promise<string> => {
    const activeCount = students.filter(s => s.status === 'active').length;
    const defaultingCount = students.filter(s => s.status === 'defaulting').length;
    const pausedCount = students.filter(s => s.status === 'paused').length;
    return generateAiResponse({
      prompt: `Analise o perfil de retenção de alunos do Centro Musical EMES: Total de Alunos: ${students.length}, Ativos: ${activeCount}, Inadimplentes: ${defaultingCount}, Trancados: ${pausedCount}. Sugira estratégias práticas de fidelização e acolhimento para este mês.`,
      systemInstruction: 'Você é um consultor especialista em gestão e retenção para escolas de música.',
      taskType: 'churn',
    });
  };

  const callAiMarketingContent = async (campaignTopic: string, targetAudience = 'Adultos e Jovens', platform = 'Instagram'): Promise<string> => {
    return generateAiResponse({
      prompt: `Crie um conteúdo de divulgação para a escola Centro Musical EMES na Vila Madalena, SP. Tema da campanha: ${campaignTopic}. Público-alvo: ${targetAudience}. Plataforma: ${platform}.`,
      systemInstruction: 'Você é o especialista em marketing musical do Centro Musical EMES. Gere legendas atrativas com gancho, valor pedagógico, chamada para ação (CTA) para aula experimental e hashtags.',
      taskType: 'marketing',
    });
  };

  const callAiMarketingPost = async (topic: string, audience = 'Geral', channel = 'Instagram'): Promise<string> => {
    return callAiMarketingContent(topic, audience, channel);
  };

  const callAiPedagogicalPlan = async (
    studentName: string,
    instrument: string,
    currentLevel: string,
    musicalTastes = 'Eclético',
    goals = 'Desenvolvimento técnico e expressividade'
  ): Promise<string> => {
    return generateAiResponse({
      prompt: `Elabore um Plano Pedagógico de 8 semanas para o aluno ${studentName} do Centro Musical EMES. Instrumento: ${instrument}, Nível Atual: ${currentLevel}, Estilos/Gostos Musicais: ${musicalTastes}, Objetivos do Aluno: ${goals}. Inclua exercícios técnicos de aquecimento, leitura/teoria e sugestões de músicas em ordem progressiva de dificuldade.`,
      systemInstruction: 'Você é o Coordenador Pedagógico Master do Centro Musical EMES, graduado em Música e Pedagogia Instrumental.',
      taskType: 'pedagogical',
    });
  };

  const callAiMessagePolisher = async (rawText: string, tone = 'Profissional e Acolhedor'): Promise<string> => {
    return generateAiResponse({
      prompt: `Reescreva e aprimore a seguinte mensagem para ser enviada aos alunos ou responsáveis do Centro Musical EMES com tom ${tone}:\n"${rawText}"`,
      systemInstruction: 'Você é o redator de comunicação oficial do Centro Musical EMES.',
      taskType: 'general',
    });
  };

  const resetAllData = () => {
    localStorage.clear();
    setSettings(initialSchoolSettings);
    setStudents(initialStudents);
    setProfessors(initialProfessors);
    setCourses(initialCourses);
    setRooms(initialRooms);
    setSchedules(initialSchedules);
    setMonthlyFees(initialMonthlyFees);
    setTransactions(initialTransactions);
    setLeads(initialLeads);
    setWhatsAppTemplates(initialWhatsAppTemplates);
    setMessages(initialMessages);
  };

  const exportDataJson = (): string => {
    const fullBackup = {
      exportedAt: new Date().toISOString(),
      schoolName: settings.schoolName,
      settings,
      students,
      professors,
      courses,
      rooms,
      schedules,
      monthlyFees,
      transactions,
      leads,
      whatsAppTemplates,
      messages,
    };
    return JSON.stringify(fullBackup, null, 2);
  };

  const importDataJson = (jsonData: string): boolean => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.students && parsed.professors) {
        if (parsed.settings) setSettings(parsed.settings);
        if (parsed.students) setStudents(parsed.students);
        if (parsed.professors) setProfessors(parsed.professors);
        if (parsed.courses) setCourses(parsed.courses);
        if (parsed.rooms) setRooms(parsed.rooms);
        if (parsed.schedules) setSchedules(parsed.schedules);
        if (parsed.monthlyFees) setMonthlyFees(parsed.monthlyFees);
        if (parsed.transactions) setTransactions(parsed.transactions);
        if (parsed.leads) setLeads(parsed.leads);
        if (parsed.whatsAppTemplates) setWhatsAppTemplates(parsed.whatsAppTemplates);
        if (parsed.messages) setMessages(parsed.messages);
        return true;
      }
    } catch (e) {
      console.error('Import failed:', e);
    }
    return false;
  };

  return (
    <SchoolContext.Provider
      value={{
        activeTab,
        setActiveTab,
        currentView: activeTab,
        setCurrentView: setActiveTab,
        searchTerm,
        setSearchTerm,
        settings,
        updateSettings,
        students,
        selectedStudent,
        setSelectedStudent,
        addStudent,
        updateStudent,
        deleteStudent,
        professors,
        addProfessor,
        updateProfessor,
        deleteProfessor,
        courses,
        addCourse,
        updateCourse,
        deleteCourse,
        rooms,
        addRoom,
        updateRoom,
        schedules,
        addSchedule,
        updateScheduleStatus,
        deleteSchedule,
        monthlyFees,
        markFeeAsPaid,
        createMonthlyFee,
        transactions,
        addTransaction,
        deleteTransaction,
        leads,
        addLead,
        updateLead,
        updateLeadStage,
        convertLeadToStudent,
        deleteLead,
        whatsAppTemplates,
        addTemplate,
        updateTemplate,
        deleteTemplate,
        messages,
        sendWhatsAppMessage,
        selectedReceiptFee,
        setSelectedReceiptFee,
        callAiStudentSummary,
        callAiGenerateMessage,
        callAiLeadResponse,
        callAiChurnAnalysis,
        callAiMarketingContent,
        callAiMarketingPost,
        callAiPedagogicalPlan,
        callAiMessagePolisher,
        resetAllData,
        exportDataJson,
        importDataJson,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};

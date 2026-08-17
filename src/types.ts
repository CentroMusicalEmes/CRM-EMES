export type MenuTab =
  | "dashboard"
  | "alunos"
  | "responsaveis"
  | "professores"
  | "turmas"
  | "cursos"
  | "agenda"
  | "frequencia"
  | "financeiro"
  | "leads"
  | "whatsapp"
  | "marketing"
  | "relatorios"
  | "automacoes"
  | "biblioteca"
  | "configuracoes"
  | "students"
  | "responsibles"
  | "classes"
  | "attendance"
  | "crm"
  | "reports"
  | "documents"
  | "settings";

export type ViewMode = MenuTab;

export type StudentStatus = "ativo" | "inativo" | "trancado" | "aviso_previo";
export type PaymentStatus = "pago" | "pendente" | "vencido" | "cancelado";
export type AttendanceStatus = "presente" | "falta" | "justificada" | "atraso";

export type LeadStage =
  | "novo"
  | "contato"
  | "contato_feito"
  | "exp_agendada"
  | "experimental_agendada"
  | "exp_realizada"
  | "experimental_realizada"
  | "negociacao"
  | "matricula_negociacao"
  | "matriculado"
  | "perdido";

export interface StudentSchedule {
  dayOfWeek: "Segunda" | "Terça" | "Quarta" | "Quinta" | "Sexta" | "Sábado";
  startTime: string; // "14:00"
  endTime: string; // "15:00"
  room: string; // "Sala 02 - Piano Acústico"
}

export interface StudentContract {
  contractNumber: string;
  startDate: string;
  durationMonths: number;
  monthlyFee: number;
  dueDay: number;
  discountPercent: number;
  status: "assinado" | "pendente" | "vencido";
  termsAccepted: boolean;
}

export interface PedagogicalRecord {
  id: string;
  date: string;
  topic: string;
  piecesPracticed: string[];
  technicalProgress: string;
  professorNotes: string;
  ratingScore: number; // 1 to 5
}

export interface StudentObservation {
  id: string;
  date: string;
  author: string;
  category: "pedagogico" | "comportamental" | "financeiro" | "geral";
  text: string;
}

export interface CommunicationMessage {
  id: string;
  date: string;
  channel: "whatsapp" | "email" | "sms";
  direction: "enviada" | "recebida";
  sender: string;
  recipient: string;
  content: string;
  status: "entregue" | "lida" | "enviando" | "falha";
}

export interface DocumentFile {
  id: string;
  title: string;
  category: "contrato" | "partitura" | "recibo" | "metodo" | "termo";
  fileUrl?: string;
  dateAdded: string;
  size?: string;
  relatedStudentId?: string;
  relatedStudentName?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  avatar: string;
  status: StudentStatus;
  enrolledCourseId: string;
  courseName: string;
  instrument: string;
  level: "Iniciante" | "Intermediário" | "Avançado";
  professorId: string;
  professorName: string;
  classId?: string;
  className?: string;
  classType: "individual" | "grupo";
  schedule: StudentSchedule;
  responsibleId?: string;
  responsibleName?: string;
  responsiblePhone?: string;
  responsibleEmail?: string;
  responsibleRelationship?: string;
  contract: StudentContract;
  attendanceRate: number; // e.g. 92
  consecutiveAbsences: number;
  pedagogicalProgress: PedagogicalRecord[];
  observations: StudentObservation[];
  documents: DocumentFile[];
  messages: CommunicationMessage[];
  createdAt: string;
}

export interface Responsible {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  rg?: string;
  address?: string;
  relationship: "Pai" | "Mãe" | "Responsável Legal" | "Tutor" | "Outro";
  studentIds: string[];
  financialStatus: "em_dia" | "inadimplente";
  totalPendingAmount: number;
  notes?: string;
}

export interface Professor {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  instruments: string[];
  hourlyRate: number;
  commissionPercent: number;
  assignedClassIds: string[];
  assignedStudentIds: string[];
  bio: string;
  availability: string[]; // e.g. ["Segunda 14:00-19:00", "Quarta 09:00-18:00"]
  activeStudentsCount: number;
  status: "ativo" | "ferias" | "inativo";
}

export interface Course {
  id: string;
  name: string;
  category: "Instrumento" | "Voz" | "Teoria" | "Infantil" | "Prática de Conjunto";
  defaultDurationMinutes: number;
  defaultMonthlyFee: number;
  description: string;
  icon: string;
  activeStudentsCount: number;
  levelCount: number;
}

export interface ClassGroup {
  id: string;
  name: string;
  courseId: string;
  courseName: string;
  instrument: string;
  professorId: string;
  professorName: string;
  dayOfWeek: "Segunda" | "Terça" | "Quarta" | "Quinta" | "Sexta" | "Sábado";
  startTime: string;
  endTime: string;
  room: string;
  maxCapacity: number;
  studentIds: string[];
  status: "ativa" | "lotada" | "em_formacao" | "concluida";
}

export type SchoolClass = ClassGroup;

export interface LessonEvent {
  id: string;
  title: string;
  type: "regular" | "experimental" | "reposicao" | "workshop" | "ensaio";
  studentId?: string;
  studentName?: string;
  leadId?: string;
  leadName?: string;
  professorId: string;
  professorName: string;
  courseId: string;
  courseName: string;
  classId?: string;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  room: string;
  status: "agendada" | "concluida" | "falta_aluno" | "falta_justificada" | "cancelada";
  notes?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  lessonId?: string;
  studentId: string;
  studentName: string;
  courseName: string;
  classId?: string;
  professorId?: string;
  professorName?: string;
  status: AttendanceStatus;
  notes?: string;
  notifiedResponsible: boolean;
  responsiblePhone?: string;
}

export interface FinancialRecord {
  id: string;
  studentId: string;
  studentName: string;
  responsibleName?: string;
  responsiblePhone?: string;
  courseName: string;
  referenceMonth: string; // "Março / 2026"
  amount: number;
  discount: number;
  finalAmount: number;
  dueDate: string; // YYYY-MM-DD
  paymentDate?: string;
  paidDate?: string;
  status: PaymentStatus;
  paymentMethod?: "pix" | "boleto" | "cartao" | "dinheiro" | "transferencia";
  receiptNumber?: string;
  pixQrCodeUrl?: string;
  reminderSent?: boolean;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  instrumentInterest?: string;
  interestCourse?: string;
  preferredShift?: "Manhã" | "Tarde" | "Noite" | "Sábado";
  source: string;
  stage: LeadStage;
  notes?: string;
  createdAt?: string;
  lastContactAt?: string;
  scheduledTrialDate?: string;
  scheduledTrialTime?: string;
  scheduledProfessorId?: string;
  estimatedValue?: number;
  ageGroup?: "Infantil (4-8)" | "Jovem (9-17)" | "Adulto (18+)";
  lostReason?: string;
}

export interface WhatsAppTemplate {
  id: string;
  title: string;
  category:
    | "boas_vindas"
    | "lembrete_aula"
    | "falta_aluno"
    | "cobranca"
    | "aniversario"
    | "reativacao"
    | "marketing";
  message?: string;
  content?: string;
  variables?: string[];
}

export interface AutomationRule {
  id: string;
  title: string;
  triggerEvent?: string;
  trigger?: string;
  actionDescription?: string;
  action?: string;
  active?: boolean;
  isActive?: boolean;
  channel: string;
  executionCount?: number;
  dispatchesToday?: number;
  lastTriggered?: string;
  description?: string;
}

export interface MarketingCampaign {
  id: string;
  title: string;
  channel: "Instagram" | "WhatsApp" | "Google Ads" | "Facebook" | "Recital";
  status: "ativa" | "pausada" | "planejada" | "concluida";
  startDate: string;
  budget: number;
  leadsGenerated: number;
  enrolledCount: number;
  roi: number;
  contentCopy?: string;
}

export interface SchoolSettings {
  schoolName: string;
  cnpj: string;
  phone: string;
  whatsappNumber?: string;
  email: string;
  address: string;
  cityState?: string;
  pixKey: string;
  pixKeyType?: "CNPJ" | "E-mail" | "Telefone" | "Chave Aleatória";
  businessHours?: string;
  rooms?: string[];
  defaultContractTerms?: string;
  defaultDueDay?: number;
}

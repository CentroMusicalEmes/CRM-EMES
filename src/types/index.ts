export type MenuTab =
  | 'dashboard'
  | 'students'
  | 'professors'
  | 'professores' // alias
  | 'courses'
  | 'schedule'
  | 'agenda' // alias
  | 'financial'
  | 'financeiro' // alias
  | 'crm'
  | 'leads' // alias
  | 'whatsapp'
  | 'ai-assistant'
  | 'automations' // alias
  | 'settings';

export type StudentStatus = 'active' | 'inactive' | 'paused' | 'defaulting';

export type StudentLevel = 'Iniciante' | 'Intermediário' | 'Avançado' | 'Kids' | 'Preparatório';

export type WeekDay = 'Segunda' | 'Terça' | 'Quarta' | 'Quinta' | 'Sexta' | 'Sábado';

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  birthDate?: string;
  document?: string; // CPF
  responsibleName?: string;
  responsiblePhone?: string;
  responsibleDocument?: string;
  
  // Course info
  courseId: string;
  courseName: string;
  instrument: string;
  level: StudentLevel;
  professorId: string;
  professorName: string;
  
  // Schedule
  dayOfWeek: WeekDay;
  timeSlot: string; // e.g. "14:00 - 15:00"
  roomId: string;
  
  // Status & Financial
  status: StudentStatus;
  monthlyFee: number;
  dueDay: number; // dia do vencimento (ex: 10)
  enrollmentDate: string;
  
  // Pedagogical info
  musicalGoals?: string;
  preferredGenres?: string[];
  currentRepertoire?: string[];
  notes?: string;
  pedagogicalPlan?: string;
  attendanceRate?: number; // 0-100%
}

export interface Professor {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  instruments: string[];
  bio?: string;
  hourlyRate: number; // Valor hora/aula em R$
  commissionPercentage?: number; // % comissão
  availableDays: WeekDay[];
  status: 'active' | 'inactive';
  color: string;
}

export interface Course {
  id: string;
  name: string;
  category: 'Instrumento' | 'Vocal' | 'Teoria & Prática' | 'Infantil' | 'Produção';
  instruments: string[];
  description: string;
  defaultMonthlyFee: number;
  durationMinutes: number;
  iconName: string;
  totalStudents?: number;
  color: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  equipment: string[];
  color: string;
}

export type AttendanceStatus = 'present' | 'absent_justified' | 'absent_unjustified' | 'rescheduled' | 'scheduled';

export interface LessonSchedule {
  id: string;
  studentId: string;
  studentName: string;
  professorId: string;
  professorName: string;
  courseName: string;
  instrument: string;
  roomId: string;
  roomName: string;
  date: string; // YYYY-MM-DD
  dayOfWeek: WeekDay;
  startTime: string; // "14:00"
  endTime: string; // "15:00"
  status: AttendanceStatus;
  lessonNotes?: string;
  homework?: string;
}

export type TransactionType = 'income' | 'expense';
export type TransactionCategory =
  | 'Mensalidade'
  | 'Matrícula'
  | 'Venda de Material'
  | 'Aluguel de Estúdio/Sala'
  | 'Repasse de Professor'
  | 'Aluguel do Espaço'
  | 'Energia & Água'
  | 'Internet & Telefonia'
  | 'Manutenção de Instrumentos'
  | 'Marketing & Anúncios'
  | 'Impostos & Taxas'
  | 'Outros';

export type PaymentMethod = 'PIX' | 'Cartão de Crédito' | 'Cartão de Débito' | 'Boleto' | 'Dinheiro' | 'Transferência';

export type PaymentStatus = 'paid' | 'pending' | 'overdue' | 'cancelled';

export interface MonthlyFee {
  id: string;
  studentId: string;
  studentName: string;
  courseName: string;
  monthReference: string; // "2026-08"
  dueDate: string; // "2026-08-10"
  amount: number;
  discount: number;
  finalAmount: number;
  status: PaymentStatus;
  paidDate?: string;
  paymentMethod?: PaymentMethod;
  receiptNumber?: string;
  notes?: string;
}

export interface FinancialTransaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string; // YYYY-MM-DD
  status: PaymentStatus;
  paymentMethod: PaymentMethod;
  studentId?: string;
  studentName?: string;
  professorId?: string;
  professorName?: string;
  referenceMonth?: string;
  notes?: string;
}

export type LeadStage = 'new' | 'trial_scheduled' | 'trial_completed' | 'proposal_sent' | 'won' | 'lost';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  instrumentInterest?: string;
  interestCourse?: string;
  age?: number;
  experienceLevel?: string;
  stage: LeadStage;
  source: 'Instagram' | 'Google' | 'WhatsApp' | 'Indicação' | 'Fachada' | 'Outro';
  notes?: string;
  createdAt: string;
  lastContactDate?: string;
  scheduledTrialDate?: string;
  assignedProfessorId?: string;
  estimatedValue?: number;
}

export interface WhatsAppTemplate {
  id: string;
  title: string;
  category: 'Lembrete de Aula' | 'Cobrança' | 'Boas-Vindas' | 'Experimental' | 'Aniversário' | 'Feedback';
  content: string;
  message?: string;
  variables: string[];
}

export interface CommunicationMessage {
  id: string;
  recipientPhone: string;
  recipientName: string;
  relatedStudentId?: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read' | 'failed';
  channel: 'whatsapp' | 'email' | 'sms';
}

export type WhatsAppLog = CommunicationMessage;

export interface SchoolSettings {
  schoolName: string;
  tagline: string;
  cnpj: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  pixKey: string;
  pixKeyType: 'CNPJ' | 'Email' | 'Telefone' | 'Aleatória';
  pixBeneficiary: string;
  defaultMonthlyFee: number;
  defaultEnrollmentFee: number;
  defaultDueDay: number;
  operatingHours: string;
  logoUrl?: string;
  whatsappReminderTemplate?: string;
}

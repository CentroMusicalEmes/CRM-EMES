import React, { useState } from 'react';
import { SchoolProvider, useSchool } from './context/SchoolContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { StudentsView } from './components/StudentsView';
import { ProfessorsView } from './components/ProfessorsView';
import { CoursesView } from './components/CoursesView';
import { ScheduleView } from './components/ScheduleView';
import { FinancialView } from './components/FinancialView';
import { CrmLeadsView } from './components/CrmLeadsView';
import { AiAssistantView } from './components/AiAssistantView';
import { WhatsAppHubView } from './components/WhatsAppHubView';
import { ReportsView } from './components/ReportsView';
import { LibraryDocsView } from './components/LibraryDocsView';
import { SettingsView } from './components/SettingsView';

import { NewStudentModal } from './components/NewStudentModal';
import { StudentDetailModal } from './components/StudentDetailModal';
import { ReceiptModal } from './components/ReceiptModal';

const AppContent: React.FC = () => {
  const {
    activeTab,
    selectedStudent,
    setSelectedStudent,
    selectedReceiptFee,
    setSelectedReceiptFee,
  } = useSchool();

  const [showNewStudentModal, setShowNewStudentModal] = useState(false);
  const [showNewLeadModal, setShowNewLeadModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-slate-100 overflow-hidden font-sans text-slate-900 antialiased selection:bg-amber-200 selection:text-amber-950">
      {/* Sidebar Navigation */}
      <Sidebar mobileOpen={mobileMenuOpen} onCloseMobile={() => setMobileMenuOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <Header
          onOpenNewStudent={() => setShowNewStudentModal(true)}
          onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        />

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto bg-slate-100 pb-12">
          {activeTab === 'dashboard' && (
            <DashboardView
              onOpenNewStudent={() => setShowNewStudentModal(true)}
              onOpenNewLead={() => setShowNewLeadModal(true)}
            />
          )}

          {activeTab === 'students' && (
            <StudentsView onOpenNewStudent={() => setShowNewStudentModal(true)} />
          )}

          {(activeTab === 'professors' || activeTab === 'professores') && <ProfessorsView />}

          {(activeTab === 'courses' || activeTab === 'turmas' || activeTab === 'cursos') && <CoursesView />}

          {(activeTab === 'schedule' || activeTab === 'agenda' || activeTab === 'frequencia') && <ScheduleView />}

          {(activeTab === 'financial' || activeTab === 'financeiro') && <FinancialView />}

          {(activeTab === 'crm' || activeTab === 'leads' || activeTab === 'marketing') && <CrmLeadsView />}

          {(activeTab === 'ai-assistant' || activeTab === 'automacoes') && <AiAssistantView />}

          {(activeTab === 'whatsapp' || activeTab === 'comunicacao') && <WhatsAppHubView />}

          {(activeTab === 'reports' || activeTab === 'relatorios') && <ReportsView />}

          {(activeTab === 'library' || activeTab === 'biblioteca' || activeTab === 'documentos') && <LibraryDocsView />}

          {(activeTab === 'settings' || activeTab === 'configuracoes') && <SettingsView />}
        </main>
      </div>

      {/* Global Modals */}
      {showNewStudentModal && (
        <NewStudentModal onClose={() => setShowNewStudentModal(false)} />
      )}

      {selectedStudent && (
        <StudentDetailModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}

      {selectedReceiptFee && (
        <ReceiptModal
          fee={selectedReceiptFee}
          onClose={() => setSelectedReceiptFee(null)}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <SchoolProvider>
      <AppContent />
    </SchoolProvider>
  );
}

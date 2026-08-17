import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize server-side Gemini client with user-agent telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Gemini API: Resumo Inteligente 360° do Aluno
  app.post("/api/gemini/student-summary", async (req, res) => {
    try {
      const { student } = req.body;
      if (!student) {
        return res.status(400).json({ error: "Dados do aluno são obrigatórios" });
      }

      const prompt = `Você é o coordenador pedagógico e gestor sênior de uma escola de música renomada ("Centro Musical").
Analise detalhadamente o perfil do aluno abaixo e forneça um resumo executivo 360° em português estruturado em tópicos:

Dados do Aluno:
- Nome: ${student.name}
- Curso/Instrumento: ${student.courseName || student.instrument}
- Professor: ${student.professorName}
- Status de Matrícula: ${student.status}
- Frequência / Presença: ${student.attendanceRate || "85%"}
- Histórico Financeiro: ${JSON.stringify(student.financialHistory || [])}
- Evolução Pedagógica e Observações: ${JSON.stringify(student.pedagogicalProgress || student.observations || [])}

Por favor forneça:
1. 🎯 **Diagnóstico Geral**: Visão holística do engajamento e situação do aluno.
2. 🎵 **Status Pedagógico & Repertório**: Avaliação do ritmo de aprendizado e próximas metas musicais recomendadas.
3. ⚠️ **Risco de Evasão / Inadimplência**: Nível de risco (Baixo, Médio, Alto) com justificativa.
4. 💡 **Ações Práticas Recomendadas**: 3 recomendações claras para o coordenador, professor e secretaria aplicarem essa semana.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
      });

      res.json({ summary: response.text });
    } catch (error: any) {
      console.error("Erro na API Gemini student-summary:", error);
      res.status(500).json({
        error: "Falha ao gerar resumo do aluno via IA",
        details: error.message || String(error),
      });
    }
  });

  // Gemini API: Geração de Mensagens Personalizadas (WhatsApp/Email)
  app.post("/api/gemini/generate-message", async (req, res) => {
    try {
      const { type, contextData, tone } = req.body;
      const prompt = `Você é o especialista de atendimento e comunicação de uma escola de música acolhedora e profissional.
Crie uma mensagem de WhatsApp pronta para envio para o seguinte caso:
- Tipo de Mensagem: ${type} (ex: cobrança empática, lembrete de aula experimental, notificação de falta para responsável, parabéns de aniversário, reativação de aluno)
- Tom desejado: ${tone || "Acolhedor, profissional e amigável"}
- Contexto e Dados: ${JSON.stringify(contextData)}

Instruções:
- Escreva em português do Brasil com pontuação impecável e emojis musicais adequados (sem exagero).
- Utilize variáveis ou deixe o texto 100% pronto para copiar ou enviar via WhatsApp.
- Seja empático e resolutivo.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
      });

      res.json({ message: response.text });
    } catch (error: any) {
      console.error("Erro na API Gemini generate-message:", error);
      res.status(500).json({
        error: "Falha ao gerar mensagem via IA",
        details: error.message || String(error),
      });
    }
  });

  // Gemini API: Assistente de Respostas para Leads no WhatsApp
  app.post("/api/gemini/lead-response", async (req, res) => {
    try {
      const { leadInfo, userMessage, courseInfo } = req.body;
      const prompt = `Você é o consultor de matrículas experiente da escola de música "Centro Musical".
Um lead interessado enviou a seguinte mensagem ou dúvida:
"${userMessage}"

Informações do Lead:
- Nome: ${leadInfo?.name || "Interessado"}
- Instrumento de Interesse: ${leadInfo?.instrumentInterest || "Música"}
- Informações sobre Cursos/Metodologia: ${courseInfo || "Aulas práticas individuais e em grupo, para todas as idades (infantil a adulto), salas acústicas equipadas, recital semestral e aula experimental gratuita."}

Crie uma resposta de WhatsApp irresistível que:
1. Responda à dúvida de forma clara e simpática.
2. Destaque o diferencial da escola (metodologia prática, professores formados, flexibilidade).
3. Faça uma chamada para ação (CTA) convidando para agendar uma Aula Experimental Gratuita essa semana.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Erro na API Gemini lead-response:", error);
      res.status(500).json({
        error: "Falha ao sugerir resposta para lead",
        details: error.message || String(error),
      });
    }
  });

  // Gemini API: Análise Preditiva de Inadimplência e Previsão de Evasão (Churn)
  app.post("/api/gemini/churn-analysis", async (req, res) => {
    try {
      const { schoolStats, delinquentList, attendanceDropList } = req.body;
      const prompt = `Você é um consultor financeiro e de retenção para escolas e academias.
Analise a situação de inadimplência e frequência da escola de música:

Métricas Gerais:
- Total Alunos Ativos: ${schoolStats?.activeStudents || 120}
- Taxa de Inadimplência Atual: ${schoolStats?.delinquencyRate || "8.5%"}
- Lista de Alunos com Pendências ou Faltas: ${JSON.stringify({ delinquentList, attendanceDropList })}

Gere um relatório analítico contendo:
1. 📊 **Diagnóstico do Fluxo de Caixa**: Análise do impacto das mensalidades em atraso.
2. 🎯 **Classificação de Risco**: Quais perfis têm maior probabilidade de cancelamento se não abordados.
3. 🤝 **Régua de Cobrança Empática**: Script de negociação e proposta de parcelamento ou incentivo PIX.
4. 🛡️ **Plano de Retenção Ativa**: 3 iniciativas para reengajar alunos desmotivados antes de trancarem.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
      });

      res.json({ analysis: response.text });
    } catch (error: any) {
      console.error("Erro na API Gemini churn-analysis:", error);
      res.status(500).json({
        error: "Falha ao gerar análise de churn",
        details: error.message || String(error),
      });
    }
  });

  // Gemini API: Criador de Conteúdo de Marketing & Redes Sociais
  app.post("/api/gemini/marketing-content", async (req, res) => {
    try {
      const { campaignTopic, targetAudience, platform } = req.body;
      const prompt = `Você é um especialista em Marketing Digital focado em captação e branding para escolas de música.
Crie um pacote de conteúdo de alta conversão para:
- Tema: ${campaignTopic || "Matrículas Abertas / Aula Experimental Gratuita de Canto e Violão"}
- Público-Alvo: ${targetAudience || "Pais de crianças de 5 a 12 anos e adultos querendo realizar o sonho de tocar"}
- Plataforma Principal: ${platform || "Instagram e WhatsApp"}

Forneça:
1. 📸 **Ideia de Post no Feed/Reels**: Gancho visual (Hook), Legenda envolvente, Hashtags estratégicas e CTA.
2. 📱 **Roteiro de 3 Stories Dinâmicos**: Sequência com enquete e link direto para WhatsApp.
3. 💬 **Disparo de Mensagem WhatsApp para Lista de Espera/Leads**: Texto curto e magnético com oferta especial.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
      });

      res.json({ content: response.text });
    } catch (error: any) {
      console.error("Erro na API Gemini marketing-content:", error);
      res.status(500).json({
        error: "Falha ao gerar conteúdo de marketing",
        details: error.message || String(error),
      });
    }
  });

  // Gemini API: Plano Pedagógico & Sugestão de Repertório Musical
  app.post("/api/gemini/pedagogical-plan", async (req, res) => {
    try {
      const { studentName, instrument, currentLevel, musicalTastes, goals } = req.body;
      const prompt = `Você é um mestre de educação musical renomado.
Elabore um plano pedagógico personalizado de 4 semanas para o seguinte aluno:
- Aluno: ${studentName || "Aluno"}
- Instrumento: ${instrument || "Violão"}
- Nível Atual: ${currentLevel || "Iniciante Intermediário"}
- Gostos Musicais: ${musicalTastes || "Rock, MPB e Pop"}
- Metas do Aluno: ${goals || "Tocar músicas completas com ritmo constante e aprender solos básicos"}

Estruture o plano com:
- **Semana 1 a 4**: Exercício técnico específico, Teoria aplicada, Música do repertório sugerida (com tonalidade/dica) e Desafio da semana.
- **Dica Pedagógica para o Professor**: Como manter a motivação em alta e acompanhar a evolução.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
      });

      res.json({ plan: response.text });
    } catch (error: any) {
      console.error("Erro na API Gemini pedagogical-plan:", error);
      res.status(500).json({
        error: "Falha ao gerar plano pedagógico",
        details: error.message || String(error),
      });
    }
  });

  // Gemini API: Assistente Global do Centro Musical (Copiloto)
  app.post("/api/gemini/assistant", async (req, res) => {
    try {
      const { prompt, schoolContext } = req.body;
      const systemPrompt = `Você é o Copiloto IA de Gestão do Centro Musical ("Centro Musical Gestão & CRM Pro").
Você ajuda a direção, secretaria e professores a gerenciarem a escola com maestria.
Contexto atual da escola: ${JSON.stringify(schoolContext || {})}

Responda à solicitação do usuário com clareza, empatia, precisão profissional e foco em resultados práticos no contexto de uma escola de música.
Pergunta/Solicitação: "${prompt}"`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: systemPrompt,
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Erro na API Gemini assistant:", error);
      res.status(500).json({
        error: "Falha ao consultar assistente IA",
        details: error.message || String(error),
      });
    }
  });

  // Vite middleware for development vs static build in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Centro Musical Server running on port ${PORT}`);
  });
}

startServer();

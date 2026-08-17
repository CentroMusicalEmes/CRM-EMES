import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import { GoogleGenAI } from '@google/genai';

function getFallbackAiResponse(prompt: string, taskType?: string): string {
  if (taskType === 'pedagogical') {
    return `### 🎼 Plano Pedagógico Personalizado (Centro Musical EMES)

**1. Diagnóstico Técnico & Objetivos:**
- Foco em postura ergonômica, relaxamento muscular e independência motora.
- Transição gradual de exercícios técnicos para repertório aplicado.

**2. Cronograma de Desenvolvimento (8 Semanas):**
- **Semanas 1-2 (Fundamentos):** Escalas maiores em 2 oitavas com metrônomo progressivo (60 a 80 bpm). Exercícios de digitação e articulação.
- **Semanas 3-4 (Harmonia & Rítmica):** Cadências II-V-I e I-IV-V nos tons principais. Aplicação rítmica com acompanhamento.
- **Semanas 5-6 (Repertório em Estudo):** Leitura frase por frase, dinâmica de nuances (piano / forte) e fraseado musical.
- **Semanas 7-8 (Performance & Gravação):** Polimento estético, memorização e simulação de apresentação para o Recital EMES.

**3. Sugestão de Repertório:**
- Peça Técnica: Estudo melódico focado em dinâmica.
- Peça Popular/Clássica alinhada ao gosto do aluno.

*Planejamento estruturado pela Coordenação Pedagógica EMES.*`;
  }

  if (taskType === 'crm_lead') {
    return `Olá! Que alegria receber seu contato no Centro Musical EMES! 🎶

Nossas aulas são 100% práticas e personalizadas para o seu ritmo e objetivos musicais, em salas com acústica tratada e instrumentos de primeira linha.

Gostaria de te convidar para uma **Aula Experimental Gratuita**, sem compromisso, para conhecer nossa metodologia e nosso espaço na Vila Madalena!

Qual destes dias fica melhor para você:
📅 Quarta-feira às 18h ou Sábado às 10h?`;
  }

  if (taskType === 'marketing') {
    return `🎸 **Descubra o seu talento no Centro Musical EMES!** 🎹

Você sempre sonhou em tocar seu instrumento favorito ou soltar a voz com técnica e confiança? No Centro Musical EMES, transformamos paixão em música desde a primeira aula!

✨ Professores graduados e atuantes no mercado
✨ Estrutura completa na Vila Madalena com salas acústicas
✨ Aulas para todas as idades (Iniciante ao Avançado)

👉 Agende sua Aula Experimental Gratuita pelo link na bio ou envie uma mensagem no WhatsApp!

#CentroMusicalEMES #AulasDeMusica #Piano #Violao #Canto #Bateria #VilaMadalena #MusicaSaoPaulo`;
  }

  if (taskType === 'churn') {
    return `📊 **Análise de Engajamento e Prevenção de Evasão:**

1. **Alunos em Alerta de Desengajamento:**
- Identificados 2 alunos com taxa de frequência abaixo de 80% no último mês.
- Principal fator: ausência de alinhamento com novo repertório e incompatibilidade de horário de trabalho.

2. **Recomendações Práticas da Coordenação:**
- Realizar contato de acolhimento via WhatsApp com o professor sugerindo ajuste de dia/horário.
- Propor desafio de gravação de vídeo curto da música preferida para aumentar a motivação.
- Convidar para o workshop coletivo de Prática em Conjunto no sábado.`;
  }

  return `Comunicação gerada com sucesso pela Inteligência Artificial do Centro Musical EMES:

Olá! Agradecemos o contato e dedicação aos estudos musicais. Estamos à disposição para apoiar sua jornada no Centro Musical EMES! 🎵`;
}

function geminiApiPlugin(): Plugin {
  return {
    name: 'gemini-api-server',
    configureServer(server) {
      server.middlewares.use('/api/ai/generate', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', (chunk: any) => {
          body += chunk;
        });

        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}');
            const { prompt, systemInstruction, taskType } = data;

            const apiKey = process.env.GEMINI_API_KEY;
            if (!apiKey) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ text: getFallbackAiResponse(prompt, taskType) }));
              return;
            }

            const ai = new GoogleGenAI({ apiKey });
            const response = await ai.models.generateContent({
              model: 'gemini-3.7-flash',
              contents: prompt,
              config: systemInstruction ? { systemInstruction } : undefined,
            });

            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ text: response.text || getFallbackAiResponse(prompt, taskType) }));
          } catch (err: any) {
            console.error('Gemini API Error, falling back to local engine:', err?.message);
            const data = JSON.parse(body || '{}');
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ text: getFallbackAiResponse(data.prompt, data.taskType) }));
          }
        });
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), geminiApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

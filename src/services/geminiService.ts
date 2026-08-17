/**
 * Gemini Service - Client proxy for School AI operations
 */

export interface AiGenerateOptions {
  prompt: string;
  systemInstruction?: string;
  taskType?: 'pedagogical' | 'crm_lead' | 'marketing' | 'churn' | 'general';
}

export async function generateAiResponse(options: AiGenerateOptions): Promise<string> {
  try {
    const res = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(options),
    });

    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }

    const data = await res.json();
    return data.text || 'Sem resposta gerada.';
  } catch (error) {
    console.warn('API error, using client fallback:', error);
    return getClientFallback(options);
  }
}

function getClientFallback(options: AiGenerateOptions): string {
  if (options.taskType === 'pedagogical') {
    return `### 🎼 Plano Pedagógico Personalizado (Centro Musical EMES)\n\n**1. Objetivos do Trimestre:**\n- Desenvolvimento técnico com foco em afinação, relaxamento e precisão rítmica.\n- Estudo estruturado de repertório selecionado.\n\n**2. Divisão de Rotina Semanal (45min/dia):**\n- 10 min: Aquecimento, escalas e arpejos com metrônomo.\n- 15 min: Exercícios de leitura e coordenação motora.\n- 20 min: Fraseado e interpretação da peça em estudo.\n\n**3. Metas de Performance:**\n- Gravação de vídeo de autoavaliação a cada 3 semanas.\n- Participação na Audição Semestral do Centro Musical EMES.`;
  }
  if (options.taskType === 'crm_lead') {
    return `Olá! Muito obrigado pelo interesse no Centro Musical EMES! 🎶\n\nNossas aulas são individuais e 100% práticas, ministradas por professores graduados em salas com excelente tratamento acústico.\n\nGostaria de te convidar para uma Aula Experimental Gratuita esta semana na nossa unidade da Vila Madalena! Qual o melhor horário para você?`;
  }
  return `Olá! Agradecemos o contato com o Centro Musical EMES. Estamos à disposição para tirar qualquer dúvida e apoiar sua evolução musical! 🎵`;
}

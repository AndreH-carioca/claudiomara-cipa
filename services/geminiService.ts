import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from '../constants';

// Initialize the API client
// Note: In a real production app, ensure API_KEY is set in your environment variables.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const sendMessageToCandidateAI = async (history: { role: 'user' | 'model', text: string }[], message: string): Promise<string> => {
  if (!apiKey) {
    return "O sistema de chat está em modo de demonstração (sem chave de API configurada). Por favor, vote Claudiomara Higino!";
  }

  try {
    const model = 'gemini-3-flash-preview';
    
    // Create chat session
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({
      message: message
    });

    return result.text || "Desculpe, não consegui processar sua resposta no momento. Mas lembre-se: Segurança em primeiro lugar!";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Ocorreu um erro temporário na comunicação. Tente novamente em instantes.";
  }
};
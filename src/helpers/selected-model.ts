/**
 * Función para centralizar el modelo a usar en el proyecto
 *
 * También agregué otras opciones si lo quieres cambiar
 */

// OpenAI:
// npm i @ai-sdk/openai
// import { openai } from '@ai-sdk/openai';


// Groq:
import { groq } from '@ai-sdk/groq';

export const model = groq('openai/gpt-oss-20b');
// export const model = groq('openai/gpt-oss-120b');

// Anthropic:
// export const model = anthropic('claude-haiku-4-5');

// OpenAI:
// export const model = openai('gpt-6-luna');

// Gemini:
// export const model = google('gemini-2.5-flash');

// Ollama:
// export const model = ollama('gpt-oss');

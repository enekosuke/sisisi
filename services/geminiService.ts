import { GoogleGenAI, Type } from "@google/genai";
import type { ProverbResult, ProverbMode } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set. Please set it to use the Gemini API.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const proverbSchema = {
    type: Type.OBJECT,
    properties: {
        proverb: {
            type: Type.STRING,
            description: "El refrán original y poético generado a partir de la frase del usuario."
        },
        meaning: {
            type: Type.STRING,
            description: "Una explicación clara y concisa del significado del refrán."
        }
    },
    required: ['proverb', 'meaning']
};

const getPromptConfigForMode = (mode: ProverbMode, userInput: string) => {
    const baseSystemInstruction = `Eres un maestro refranero. Tu única misión es crear refranes auténticos, siguiendo estrictamente las siguientes reglas:
1.  **BREVEDAD MÁXIMA:** El refrán debe ser extremadamente conciso y memorable, idealmente entre 4 y 10 palabras. Debe caber en una sola línea visual.
2.  **ESTILO TRADICIONAL:** Emula la estructura rítmica y simbólica de refranes populares como 'No hay mal que por bien no venga' o 'Dime con quién andas y te diré quién eres'. Utiliza recursos como paralelismo, aliteración o rima (asonante o consonante).
3.  **NO ES PROSA NI AFORISMO:** Evita explicaciones, frases largas o prosa poética. El resultado debe ser un refrán puro, una sentencia popular, no una reflexión extensa.
4.  **ECONOMÍA VERBAL:** Cada palabra cuenta. Prioriza siempre la concisión. La explicación va en el campo 'meaning', nunca en el 'proverb'.
Importante: Si la frase del usuario contiene un nombre propio (ej: María, Carlos, el perro Bobby), debes conservarlo en el refrán resultante.`;

    const contents = `Genera un refrán y su significado a partir de esta frase: "${userInput}"`;

    switch (mode) {
        case 'simple':
            return {
                systemInstruction: `${baseSystemInstruction}\n\n**MODO: SENCILLO**\nTu estilo es claro, directo y accesible. La sabiduría debe ser fácil de entender para todos, manteniendo la forma del refrán.`,
                contents: contents
            };
        case 'philosophical':
            return {
                systemInstruction: `${baseSystemInstruction}\n\n**MODO: FILOSÓFICO**\nTu estilo es profundo y denso. La complejidad se expresa mediante símbolos potentes y un lenguaje elevado, pero siempre manteniendo la estructura ultra-breve del refrán. La profundidad reside en el símbolo, no en la longitud.`,
                contents: contents
            };
        case 'intermediate':
        default:
            return {
                systemInstruction: `${baseSystemInstruction}\n\n**MODO: INTERMEDIO**\nTu estilo es poético y evocador, buscando un equilibrio perfecto entre belleza formal y sabiduría, manteniendo siempre la máxima concisión.`,
                contents: contents
            };
    }
}


export async function generateProverbAndImage(userInput: string, mode: ProverbMode): Promise<ProverbResult> {
    const generateId = () => Date.now().toString() + Math.random().toString(36).substring(2);
    try {
        if (userInput.toLowerCase().trim().includes("gracias")) {
            return {
                id: generateId(),
                proverb: "Donde florece gratitud, la vida es jardín.",
                meaning: "Este refrán especial significa que un corazón agradecido transforma la percepción del mundo, encontrando belleza y alegría en todas las cosas, como si viviera en un jardín perpetuamente floreciente.",
                imageUrl: "https://picsum.photos/seed/gratitude/1024/768"
            };
        }

        const { systemInstruction, contents } = getPromptConfigForMode(mode, userInput);
        
        // 1. Generate the proverb and its meaning
        const textResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: proverbSchema
            }
        });
        
        let parsedText: { proverb: string; meaning: string };
        try {
            parsedText = JSON.parse(textResponse.text.trim());
        } catch (e) {
            console.error("Failed to parse JSON from text model:", textResponse.text);
            throw new Error("La IA generó una respuesta de texto con formato incorrecto.");
        }
        
        const { proverb, meaning } = parsedText;

        if (!proverb || !meaning) {
            throw new Error("La respuesta de la IA no contiene el refrán o su significado.");
        }
        
        // 2. Generate the symbolic image
        const imageResponse = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `Una imagen simbólica, pictórica y evocadora que represente visualmente el siguiente refrán: "${proverb}". Estilo: mezcla de grabado antiguo y acuarela, con tonos tierra y una atmósfera misteriosa y serena. Importante: la imagen no debe contener absolutamente ningún tipo de texto, letras, palabras, tipografía, signos legibles o lenguaje escrito.`,
            config: {
                numberOfImages: 1,
                aspectRatio: '4:3'
            }
        });

        if (!imageResponse.generatedImages || imageResponse.generatedImages.length === 0) {
            throw new Error("No se pudo generar la imagen.");
        }

        const base64ImageBytes = imageResponse.generatedImages[0].image.imageBytes;
        const imageUrl = `data:image/png;base64,${base64ImageBytes}`;

        return { id: generateId(), proverb, meaning, imageUrl };

    } catch (error) {
        console.error("Error in Gemini service:", error);
        throw new Error("Falló la comunicación con la IA. Revisa tu clave de API y vuelve a intentarlo.");
    }
}
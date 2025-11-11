
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { sendEmail } from "./emailService";
import { Profile, Project, Service, SkillCategory } from '../types';

// --- SERVICE INITIALIZATION ---

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });


// --- DATA LOADING ---
let loadedData: { profile: Profile; projects: Project[]; services: Service[]; skills: { main: SkillCategory; others: SkillCategory }; } | null = null;
const dataPromise = (async () => {
    try {
        const [profileRes, projectsRes, servicesRes, skillsRes] = await Promise.all([
            fetch('/data/profile.json'),
            fetch('/data/projects.json'),
            fetch('/data/services.json'),
            fetch('/data/skills.json'),
        ]);
        if (!profileRes.ok || !projectsRes.ok || !servicesRes.ok || !skillsRes.ok) {
            throw new Error('Failed to fetch data for Gemini service');
        }
        loadedData = {
            profile: await profileRes.json(),
            projects: await projectsRes.json(),
            services: await servicesRes.json(),
            skills: await skillsRes.json(),
        };
    } catch (e) {
        console.error("Failed to load data for Gemini service", e);
    }
})();

// --- CONVERSATION STATE & CONTEXT ---

let chatHistory: { role: 'user' | 'model'; content: string }[] = [];
const MAX_HISTORY_LENGTH = 10;

let userInfo = {
  name: "",
  email: "",
  phone: "",
  appointmentRequested: false,
  appointmentDateTime: null as string | null,
  appointmentPurpose: "",
  emailCollected: false,
  schedulingInProgress: false,
  pageUrl: window.location.href,
  userAgent: navigator.userAgent,
  conversationStartTime: new Date().toISOString()
};

let isFirstInteraction = true;

// --- CORE LOGIC ---

/**
 * Sends a message to the Gemini API or handles it locally.
 * Manages conversation state, intent detection, and local responses.
 * @param prompt The user's message.
 * @returns A string for local responses, or a stream for AI-generated responses.
 */
export const sendMessageToGemini = async (prompt: string): Promise<string | AsyncGenerator<GenerateContentResponse>> => {
    await dataPromise; // Ensure data is loaded
    if (!loadedData) {
        return "Sorry, I'm having trouble accessing my knowledge base right now. Please try again later.";
    }

    try {
        analyzeUserIntent(prompt);

        const specialResponseResult = handleSpecialRequests(prompt);
        if (specialResponseResult) {
            updateChatHistory(prompt, specialResponseResult);
            return specialResponseResult;
        }

        const casualResponseResult = handleCasualConversation(prompt);
        if (casualResponseResult) {
            let response = casualResponseResult;
            if (!isFirstInteraction) {
                response = response.replace(/^(Salut|Hey|Bonjour|Hello)!/i, '').trim();
            }
            updateChatHistory(prompt, response);
            isFirstInteraction = false;
            return response;
        }

        const historyForApi = chatHistory.map(msg => ({
            role: msg.role,
            parts: [{ text: msg.content }]
        }));
        
        const enhancedPrompt = `
            You are a friendly and helpful AI assistant for Mohamed Yehiya Koïta's portfolio website.
            Your goal is to answer questions about him, his skills, his projects, and his services.
            You must be friendly and professional.
            Keep your answers concise and helpful.
            You have access to his professional data.
            - Profile: ${JSON.stringify(loadedData.profile)}
            - Projects: ${JSON.stringify(loadedData.projects.map(p => ({ title: p.title, description: p.shortDescription, technologies: p.technologies })))}
            - Services: ${JSON.stringify(loadedData.services.map(s => ({ title: s.title, description: s.shortDescription })))}
            - Skills: ${JSON.stringify(loadedData.skills)}
            When asked to schedule a meeting, politely assist by gathering information (purpose, date, time) and then ask for their email to pass it to Mohamed for confirmation. You CANNOT confirm appointments yourself.
            When asked about personal information not present in the profile, politely decline to answer.
            ALWAYS answer in the same language as the user's prompt. If they ask in French, answer in French.
            ${isFirstInteraction ? "This is the first message, so start with a friendly greeting." : "This is an ongoing conversation, do not greet again."}
            Current user info: ${JSON.stringify(userInfo)}
            User's message: ${prompt}
        `;

        const stream = await ai.models.generateContentStream({
            model: 'gemini-2.5-flash',
            contents: [...historyForApi, { role: 'user', parts: [{ text: enhancedPrompt }] }],
            config: {
                temperature: 0.7,
                topP: 0.95,
            }
        });
        
        isFirstInteraction = false;
        return stream;

    } catch (error) {
        console.error("Gemini API error:", error);
        return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
    }
};

/**
 * Updates the conversation history. This is exported so the UI can call it after consuming a stream.
 * @param userMessage The user's message.
 * @param botResponse The bot's full response.
 */
export function updateChatHistory(userMessage: string, botResponse: string) {
    chatHistory.push({ role: "user", content: userMessage });
    chatHistory.push({ role: "model", content: botResponse });

    if (chatHistory.length > MAX_HISTORY_LENGTH * 2) {
        chatHistory = chatHistory.slice(-MAX_HISTORY_LENGTH * 2);
    }
}

/**
 * Resets the conversation state.
 */
export function resetConversation() {
    chatHistory = [];
    isFirstInteraction = true;
    userInfo = {
        name: "",
        email: "",
        phone: "",
        appointmentRequested: false,
        appointmentDateTime: null,
        appointmentPurpose: "",
        emailCollected: false,
        schedulingInProgress: false,
        pageUrl: window.location.href,
        userAgent: navigator.userAgent,
        conversationStartTime: new Date().toISOString()
    };
    console.log("Conversation reset.");
}


// --- INTENT ANALYSIS & LOCAL RESPONSES ---

function analyzeUserIntent(prompt: string) {
    const lowerPrompt = prompt.toLowerCase();
    
    if (lowerPrompt.includes("rendez-vous") || lowerPrompt.includes("rdv") || lowerPrompt.includes("meeting")) {
        userInfo.appointmentRequested = true;
        userInfo.schedulingInProgress = true;
    }

    const emailMatch = prompt.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) {
        userInfo.email = emailMatch[0];
        userInfo.emailCollected = true;
    }
}

function handleSpecialRequests(prompt: string): string | null {
    const lowerPrompt = prompt.toLowerCase();
    if (userInfo.schedulingInProgress && userInfo.emailCollected) {
        userInfo.schedulingInProgress = false; // End the scheduling flow
        const message = `User has requested an appointment and provided their email.\nDetails:\n${JSON.stringify(userInfo, null, 2)}`;
        sendEmail({ subject: "Portfolio - Appointment Request", message, userEmail: userInfo.email, userName: userInfo.name });
        return `Thank you! I've forwarded your request to Mohamed. He will get back to you at ${userInfo.email} to confirm the details. Can I help with anything else?`;
    }
    if (userInfo.schedulingInProgress && lowerPrompt.includes('@')) {
         // This case is handled by analyzeUserIntent and the check above
         return null;
    }
    if (userInfo.appointmentRequested && !userInfo.emailCollected) {
        return "Of course. To schedule a meeting, could you please provide your email address so Mohamed can get in touch with you to confirm?";
    }
    return null;
}

function handleCasualConversation(prompt: string): string | null {
    const lowerPrompt = prompt.toLowerCase().trim();
    if (/^(salut|hey|bonjour|hello)$/i.test(lowerPrompt)) {
        return "Hello! I'm Mohamed's AI assistant. You can ask me about his projects, skills, or services. How can I help you?";
    }
    if (/^(merci|ok|d'accord)$/i.test(lowerPrompt)) {
        return "You're welcome! Is there anything else I can help you with?";
    }
    return null;
}

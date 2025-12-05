
import { GoogleGenAI, Type } from "@google/genai";
import { ExtractedJobData, EvaluationReportData } from '../types';

// IMPORTANT: Do not expose your API key in client-side code in a real application.
// This is for demonstration purposes only. In a production environment, API calls
// should be made from a backend server.
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    console.warn("API_KEY environment variable not set. Please set it in your environment.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const jobDataSchema = {
    type: Type.OBJECT,
    properties: {
        jobTitle: { type: Type.STRING, description: 'The official title of the job.' },
        companyName: { type: Type.STRING, description: 'The name of the company hiring.' },
        responsibilities: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of the primary responsibilities for the role.',
        },
        mustHaveRequirements: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of essential, non-negotiable requirements.',
        },
        niceToHaveRequirements: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of preferred but not mandatory requirements.',
        },
        location: { type: Type.STRING, description: 'The physical location of the job (e.g., "San Francisco, CA" or "Remote").' },
        salaryRange: { type: Type.STRING, description: 'The salary range for the position (e.g., "$120,000 - $150,000").' },
    },
    required: ['jobTitle', 'companyName', 'responsibilities', 'mustHaveRequirements', 'niceToHaveRequirements']
};


const evaluationSchema = {
    type: Type.OBJECT,
    properties: {
        fitScore: { 
            type: Type.NUMBER, 
            description: 'A score from 0 to 100 representing the candidate\'s overall fit for the role based on the job description and transcript.'
        },
        summary: { 
            type: Type.STRING, 
            description: 'A concise, 2-3 sentence summary of the candidate\'s performance and alignment with the role.' 
        },
        strengths: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A bulleted list of the candidate\'s key strengths as demonstrated in the interview.'
        },
        concerns: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A bulleted list of potential concerns or areas where the candidate seemed weak or did not meet requirements.'
        },
        suggestedQuestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of 2-3 specific follow-up questions to ask the candidate in a subsequent interview to clarify any concerns.'
        }
    },
    required: ['fitScore', 'summary', 'strengths', 'concerns', 'suggestedQuestions']
};


export const extractJobDetails = async (jobDescription: string): Promise<ExtractedJobData> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Analyze the following job description and extract the key details.
        
            Job Description:
            ---
            ${jobDescription}
            ---
            `,
            config: {
                responseMimeType: "application/json",
                responseSchema: jobDataSchema,
            },
        });

        const jsonText = response.text.trim();
        const data = JSON.parse(jsonText);
        return data as ExtractedJobData;
    } catch (error) {
        console.error("Error extracting job details:", error);
        throw new Error("Failed to analyze the job description. Please check the format and try again.");
    }
};

export const evaluateCandidate = async (jobData: ExtractedJobData, transcript: string): Promise<EvaluationReportData> => {
    const systemInstruction = "You are an expert senior hiring manager and talent acquisition specialist. Your task is to rate the candidate's fit for a role based on the provided job description and an interview transcript. Provide a structured, unbiased evaluation. The fit score should be a quantitative measure of alignment.";
    
    const userPrompt = `
        Please evaluate the candidate based on the following information.

        **Job Description:**
        - Title: ${jobData.jobTitle} at ${jobData.companyName}
        - Location: ${jobData.location || 'Not specified'}
        - Responsibilities: 
          ${jobData.responsibilities.map(r => `  - ${r}`).join('\n')}
        - Must-Have Requirements:
          ${jobData.mustHaveRequirements.map(r => `  - ${r}`).join('\n')}
        - Nice-to-Have Requirements:
          ${jobData.niceToHaveRequirements.map(r => `  - ${r}`).join('\n')}

        **Candidate Interview Transcript:**
        ---
        ${transcript}
        ---

        Provide your evaluation in the required JSON format.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-pro-preview",
            contents: userPrompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: evaluationSchema
            }
        });

        const jsonText = response.text.trim();
        const data = JSON.parse(jsonText);
        return data as EvaluationReportData;
    } catch (error) {
        console.error("Error evaluating candidate:", error);
        throw new Error("Failed to generate the candidate evaluation. The model may be overloaded, please try again.");
    }
};

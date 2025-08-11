const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

const chatHistory = [];

async function generateResponse(prompt = "") {
	chatHistory.push({
		role: "user",
		parts: [{ text: prompt }],
	});

	const response = await ai.models.generateContent({
		model: "gemini-2.5-flash",
		contents: chatHistory,
	});

	chatHistory.push({
		role: "model",
		parts: [{ text: response.text }],
	});

	return response.text;
}

module.exports = generateResponse;

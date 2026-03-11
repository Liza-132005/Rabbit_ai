import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateSummary(data) {

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
  Analyze the following sales data and generate an executive summary.

  Data:
  ${JSON.stringify(data)}

  Include:
  - Key trends
  - Top region
  - Top product category
  - Revenue insights
  `;

  const result = await model.generateContent(prompt);

  return result.response.text();

}
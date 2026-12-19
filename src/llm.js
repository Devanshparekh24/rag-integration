import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";

dotenv.config();
const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxTokens: undefined,
  apiKey: process.env.GROQ_API_KEY,
});

 let getLlmsResponse = async (prompt) => {
  const aiMsg = await llm.invoke(prompt);
  return aiMsg;
  
};

export default getLlmsResponse;
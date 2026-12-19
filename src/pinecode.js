import dotenv from "dotenv";
dotenv.config();
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";

export const embbading = new PineconeEmbeddings({
  model: "multilingual-e5-large",
});

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.Index("Resume");
export const nameSpeace = "candidate-summary";

export const vectorStore=()=>{
    Pinecone.fromExistingIndex(embbading,{pineconeIndex,nameSpeace})
}
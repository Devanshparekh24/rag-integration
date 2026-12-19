import { fileURLToPath } from "node:url";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
impo
// 1 pdf load
const pdfPath = fileURLToPath(
  new URL("./data/Devansh_Parekh_Software_Engineer_CV-BE9nP59g (1).pdf", import.meta.url)
);
const loader = new PDFLoader(pdfPath);
const docs= await loader.load();
console.log("🚀 ~ docs:", docs)
// 2 chunk them
// 3 embbading
// 4 store in vectorDB
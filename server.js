import llm from "./src/llm.js";

let prompt = "What is GenAi";

let response = await llm(prompt);
console.log( response.content);

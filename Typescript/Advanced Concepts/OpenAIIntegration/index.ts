import OpenAI from "openai";
import "dotenv/config";

interface ChatOptions {
  systemPrompt: string;
  userPrompt: string;
  model: string;
}

//  API Key Check (Fail-fast at startup + connection verification)
function getOpenAIClient(): OpenAI {
  const apiKey = process.env.AI_API_KEY || process.env.OPENAI_API_KEY;
  const baseURL = process.env.AI_BASE_URL || "https://api.openai.com/v1";

  if (!apiKey || apiKey.trim() === "") {
    throw new Error(
      "Missing or placeholder API key. Set AI_API_KEY in your .env file.",
    );
  }

  return new OpenAI({
    apiKey,
    baseURL,
  });
}

// Verify the API key and Base URL actually work before running heavy tasks
async function verifyConnection(client: OpenAI): Promise<void> {
  try {
    // const models = await client.models.list();
    await client.models.list();
    console.log("API key and Base URL verified.");
  } catch (error) {
    if (error instanceof OpenAI.APIError && error.status === 401) {
      throw new Error(
        "Invalid API key (401 Unauthorized). Check your credentials.",
      );
    }
    throw error;
  }
}

// Chat Function with System Prompt (Works across OpenAI & custom base URLs)
async function askOpenAI(
  client: OpenAI,
  {systemPrompt, userPrompt, model}: ChatOptions,
): Promise<string> {
  const response = await client.chat.completions.create({
    model: model,
    messages: [
      {role: "system", content: systemPrompt},
      {role: "user", content: userPrompt},
    ],
    temperature: 0.7,
  });

  return response.choices[0]?.message?.content ?? "";
}

// Execution
async function main() {
  try {
    const client = getOpenAIClient();
    await verifyConnection(client);
    console.log("Calling OpenAI...");
    const reply = await askOpenAI(client, {
      systemPrompt:
        "You are a concise backend engineer. Answer in 2 short bullet points.",
      userPrompt: "Why should I use connection pooling in PostgreSQL?",
      model: process.env.AI_MODEL!,
    });

    console.log("\nAI Response:\n" + reply);
  } catch (error) {
    if (error instanceof OpenAI.APIError) {
      console.error(`API Error [${error.status}]: ${error.message}`);
    } else {
      console.error("Setup/Runtime Error:", (error as Error).message);
    }
  }
}

main();

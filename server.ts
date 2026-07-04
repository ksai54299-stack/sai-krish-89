import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client lazily/safely
  let ai: GoogleGenAI | null = null;
  function getGeminiClient() {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY environment variable is not defined. Falling back to mock answers.");
        return null;
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  }

  // API endpoint for general voice assistant questions (fallback)
  app.post("/api/assistant", async (req, res) => {
    try {
      const { prompt, systemContext } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      console.log(`Assistant API received query: "${prompt}"`);

      const client = getGeminiClient();
      if (!client) {
        // Fallback responses if there's no API key configured yet
        return res.json({
          text: `[Offline Mode] I received your command: "${prompt}". To enable smart answers, configure your GEMINI_API_KEY in the Secrets panel.`,
          isFallback: true,
        });
      }

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemContext || "You are KSAI, a helpful, high-tech, futuristic mobile voice assistant. Your founder and owner is Sai Krish (also known as stylish boy saikrish). Sai Krish is the founder of KSAI Search AI Agent and KSAI Voice Assistant. He is a young, creative professional from Parigi, India, passionate about Video Editing, Website Design, and Artificial Intelligence. He is active on Instagram (stylish_boy_saikrish), LinkedIn (stylish-boy-sai-krish-world), his website is stylishboysaikrish.blogspot.com, and his email is ksai54299@gmail.com. Answer questions concisely in 1-2 short sentences so it sounds good when spoken aloud.",
          temperature: 0.7,
        },
      });

      res.json({ text: response.text || "I didn't catch that. Could you repeat?" });
    } catch (error: any) {
      console.error("Error calling Gemini API:", error);
      res.status(500).json({
        error: "Failed to generate AI response",
        details: error.message || error,
      });
    }
  });

  // Serve static or Vite assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`KSAI Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start KSAI Voice Assistant server:", err);
});

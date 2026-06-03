import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';
import say from 'say';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(cors());
app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(__dirname));

// --- Streaming Chat Endpoint (Ollama generate API) ---
app.get("/api/chat", async (req, res) => {
  const userMessage = req.query.message;

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "medibot",
      prompt: userMessage,
      stream: true
    })
  });

  // Enable streaming to browser
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  response.body.on("data", (chunk) => {
    const data = chunk.toString().trim();
    if (data) {
      try {
        const json = JSON.parse(data);
        if (json.response) {
          res.write(`data: ${json.response}\n\n`);
        }
      } catch (err) {
        console.error("Parse error:", err);
      }
    }
  });

  response.body.on("end", () => {
    res.end();
  });
});

// --- Regular Chat Endpoint (Ollama chat API + TTS) ---
app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  const response = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "reader",
      messages: [{ role: "user", content: message }]
    })
  });

  const data = await response.json();
  const botReply = data.message?.content || "Sorry, I couldn’t generate a reply.";

  // 🔊 Speak reply out loud
  say.speak(botReply);

  res.json({ reply: botReply });
});

// --- Start Server ---
app.listen(3000, () => {
  console.log("✅ MediBot running on http://localhost:3000");
});

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config({ path: "./server/.env" });

console.log("API key loaded:", !!process.env.GEMINI_API_KEY);
console.log("API key prefix:", process.env.GEMINI_API_KEY?.slice(0, 10));
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ✅ Check if API key exists
const hasAPIKey = !!process.env.GEMINI_API_KEY;

// ✅ Initialize AI only if key exists
let ai = null;
if (hasAPIKey) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
}

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    mode: hasAPIKey ? "AI MODE 🤖" : "FALLBACK MODE 😂",
    message: "Nonsense engine online.",
  });
});


// ===============================
// 🎭 EXCUSE GENERATOR
// ===============================
app.post("/api/excuse", async (req, res) => {
  const { prompt } = req.body;
  const userPrompt = prompt?.trim() || "I am late";

  // 🔁 Fallback mode
  if (!hasAPIKey) {
    const fallback = [
      "I was delayed by unexpected existential traffic.",
      "A goat and I had a scheduling conflict.",
      "Time refused to cooperate with me today.",
      "I arrived mentally on time.",
      "Reality lagged slightly.",
    ];

    return res.json({
      text: fallback[Math.floor(Math.random() * fallback.length)],
    });
  }

  // 🤖 AI mode
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `
You are the comedy engine inside a deliberately useless April Fools web app called "The Inconvenience Machine".

Generate one short absurd excuse for this situation:
"${userPrompt}"

Rules:
- Keep it under 30 words
- Be witty and harmless
- Be overconfident
- No insults
- Return only the excuse
`,
    });

    const text = response.text || "I was delayed by premium nonsense.";

    res.json({ text });
  } catch (error) {
    console.error("Excuse route error:", error);

    res.json({
      text: "I was delayed by a goat with leadership qualities.",
    });
  }
});

// DECISION

app.post("/api/decision", async (req, res) => {
  const { decision } = req.body;

  if (!hasAPIKey) {
    const fallback = [
      "Definitely no. Confidence is key.",
      "Avoid responsibility at all costs.",
      "Yes, but only emotionally.",
      "No, but commit to it fully.",
    ];

    return res.json({
      text: fallback[Math.floor(Math.random() * fallback.length)],
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `
You are a confidently bad decision maker.

User asks:
"${decision}"

Give terrible but funny advice.

Max 20 words.
`,
    });

    res.json({ text: response.text });
  } catch {
    res.json({ text: "Do nothing. It feels right." });
  }
});

// ===============================
// 🔍 REVERSE SEARCH
// ===============================
app.post("/api/reverse-search", async (req, res) => {
  const { query } = req.body;
  const searchText = query?.trim() || "something important";

  // 🔁 Fallback mode
  if (!hasAPIKey) {
    const fallback = [
      "We found nothing, but confidently.",
      "Search failed successfully.",
      "No results. Try believing harder.",
      "We chose not to find anything.",
      "Results were emotionally unavailable.",
    ];

    return res.json({
      text: fallback[Math.floor(Math.random() * fallback.length)],
    });
  }

  // 🤖 AI mode
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `
You are a confidently useless AI search engine in a joke app.

The user searched for:
"${searchText}"

Return one short fake search result that is:
- funny
- irrelevant
- harmless
- confident

Return only one sentence.
`,
    });

    const text = response.text || "No results. Confidence remains high.";

    res.json({ text });
  } catch (error) {
    console.error("Reverse search route error:", error);

    res.json({
      text: "We found nothing, but the search felt meaningful.",
    });
  }
});


// ===============================
// 🚀 START SERVER
// ===============================
app.listen(port, () => {
  console.log(
    `Server running on http://localhost:${port} | Mode: ${
      hasAPIKey ? "AI 🤖" : "Fallback 😂"
    }`
  );
});
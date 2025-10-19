import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/transform", async (req, res) => {
  try {
    const { text, action } = req.body;

    if (!text) {
      return res.status(400).json({ error: "No text provided" });
    }

    const prompt =
      action === "shorten"
        ? `Shorten this text:\n${text}`
        : `Rewrite this text differently:\n${text}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // or "gpt-5" if available
      messages: [
        { role: "system", content: "You are a helpful assistant that edits text." },
        { role: "user", content: prompt },
      ],
    });

    const result = completion.choices[0].message.content;
    res.json({ result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));

app.post("/api/transform", async (req, res) => {
  try {
    const { text, action } = req.body;
    console.log("📩 Received:", { text, action });

    if (!text) {
      return res.status(400).json({ error: "No text provided" });
    }

    const prompt =
      action === "shorten"
        ? `Shorten this text:\n${text}`
        : `Rewrite this text differently:\n${text}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // or "gpt-4-turbo" if gpt-4o-mini unavailable
      messages: [
        { role: "system", content: "You are a helpful assistant that edits text." },
        { role: "user", content: prompt },
      ],
    });

    console.log("✅ API responded!");
    res.json({ result: completion.choices[0].message.content });
  } catch (error) {
    console.error("❌ API Error:", error);
    res.status(500).json({ error: error.message });
  }
});


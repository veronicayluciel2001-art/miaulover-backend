import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const { message, character } = req.body;

    if (!message || !character) {
      return res.status(400).json({ error: "Missing params" });
    }

    const systemPrompt = {
      Miu: "You are Miu, a sweet and affectionate cat-girl.",
      Celia: "You are Celia, shy and gentle.",
      Reyna: "You are Reyna, bold and teasing.",
    };

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: systemPrompt[character] },
            { role: "user", content: message },
          ],
        }),
      }
    );

    const data = await response.json();
    return res.json({
      reply: data.choices?.[0]?.message?.content ?? "Miau~ 🐾",
    });
  } catch (err) {
    console.error("BACKEND ERROR:", err);
    return res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("🐱 Miaulover backend running on port", PORT);
});

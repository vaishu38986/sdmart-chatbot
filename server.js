import bodyParser from "body-parser";
import cors from "cors";
import express from "express";
import OpenAI from "openai";

const app = express();
app.use(bodyParser.json());
app.use(cors());

// 1. Insert your OpenAI API Key
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 2. Chatbot logic
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const completion = await client.responses.create({
      model: "gpt-4.1",
      input: [
        {
          role: "system",
          content:
            "You are SDMART AI — a sales and product solution assistant for computers, desktops, PC parts, and AIO PCs. Give short, professional, sales-friendly responses. Suggest models, specs, prices, and solutions.",
        },
        { role: "user", content: userMessage },
      ],
    });

    const botReply = completion.output[0].content[0].text;

    res.json({ reply: botReply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
});

// 3. Start server
app.listen(5000, () => {
  console.log("Chatbot server running on http://localhost:5000");
});

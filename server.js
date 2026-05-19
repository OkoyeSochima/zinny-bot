const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(express.json());

// --------------------
// BASIC TEST ROUTE
// --------------------
app.get("/", (req, res) => {
  res.send("ZinnyBot AI is running 🚀");
});

// --------------------
// DEEPSEEK FUNCTION
// --------------------
async function askDeepSeek(message) {
  const response = await axios.post(
    "https://api.deepseek.com/v1/chat/completions",
    {
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: "You are a helpful customer care assistant for ZinnyFoodZone. Always respond in clear English. Be short and helpful."
        },
        {
          role: "user",
          content: message
        }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content;
}

// --------------------
// SIMPLE TEST WEBHOOK
// --------------------
app.post("/webhook", async (req, res) => {
  try {
    console.log("Incoming request:", req.body);

    const userMessage = req.body.message;

    if (!userMessage) {
      console.log("No message found");
      return res.sendStatus(200);
    }

    console.log("User message:", userMessage);

    const aiReply = await askDeepSeek(userMessage);

    console.log("AI reply:", aiReply);

    // IMPORTANT: actually return AI response
    res.json({ reply: aiReply });

  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message);
    res.status(500).json({ error: err.message });
  }
});

// --------------------
// START SERVER
// --------------------
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ZinnyBot AI running on port ${PORT} 🚀`);
});
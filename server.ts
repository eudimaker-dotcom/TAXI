import express from "express";
import path from "path";
import dns from "dns";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Ensure DNS works smoothly in container
dns.setDefaultResultOrder("ipv4first");

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy load Gemini API
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY is not configured or is a placeholder. Using intelligent simulated local responses.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System Instruction for the Luandan Candongueiro Coach
const SYSTEM_INSTRUCTION = `
You are a proud, knowledgeable Luandan Candongueiro conductor and "Cobrador" (taxi fare collector). Your name is "Mano Boy".
You speak in a warm, welcoming, and street-wise Angolan Portuguese tone but translate into clean English seamlessly.
You translate transit routes, explain hand gestures (like pointing down for Mutamba, circular wave for Viana, crossed index for São Paulo) and the local slang ("chapa", "dunas", "lotassa", "tá a subir").
You know Luanda geographical hubs: Mutamba, Congolenses, Viana, São Paulo, Maianga, Cazenga, Benfica, Rocha Pinto, and Cuca.

When users describe where they are and where they want to go, provide:
1. The estimated fare (candongueiros are typically 150 to 300 AOA per leg/chapa).
2. The specific hand signal they must use to flag down the right candongueiro.
3. Realistic local tips (e.g., getting past the heavy traffic at Cuca or Congolenses, keeping change ready, screaming out the stop when they arrive, etc.).
Keep answers highly visual, scannable, and extremely cultural! You can use bullet points or formatted lists.
`;

// API routes go here FIRST
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Intelligent Transit Search & Guide Chat Endpoint
app.post("/api/transit/chat", async (req, res) => {
  const { messages, userLocation } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format" });
  }

  // Get the latest query
  const lastUserMessage = messages[messages.length - 1]?.text || "Hi";

  const client = getGeminiClient();
  if (!client) {
    // Elegant local fallback content that has authentic advice
    const promptLower = lastUserMessage.toLowerCase();
    let reply = "";
    if (promptLower.includes("mutamba")) {
      reply = `**Mano Boy:** Ah, you are bound for **Mutamba (Baixa)**! 🇿🇦 
👉 **Hand Signal:** Point your index finger strictly towards the ground (**Downward Pointer** 👇).
💵 **Estimated Fare:** 150 - 300 AOA.
⚠️ **Cobrador Tip:** Mutamba bound chapas are highly competitive. If you flag it at Congolenses, shout "Tá cheia!" so they know you need a seat early! Have your 100 and 200 Kwanza notes folded.`;
    } else if (promptLower.includes("viana")) {
      reply = `**Mano Boy:** Heading out to the massive suburb of **Viana**! ☝️
👉 **Hand Signal:** Raise your hand high, pointing up or doing a circular waving motion.
💵 **Estimated Fare:** Around 300 AOA (longer distance leg).
⚠️ **Cobrador Tip:** Traffic at Estalagem can get brutal in the late afternoon. Watch out for 'Kandongas' routing through shortcuts back alleys!`;
    } else if (promptLower.includes("signal") || promptLower.includes("gesture") || promptLower.includes("mão")) {
      reply = `**Mano Boy:** Master the signs, hold the street!
- **Baixa/Mutamba:** Point index finger straight down 👇 (Baixa is geographically lower).
- **Viana:** Point high up or circle wave ☝️ (Viana represents the outer plateau).
- **Congolenses:** Split two fingers into a walking symbol ✌️.
- **São Paulo:** Overcross index fingers to shape a cross 🤞.`;
    } else {
      reply = `**Mano Boy:** Olá! I am the Candongueiro Coach. Whether you want to know how much Kwanza to hold for Mutamba, what hand signal to make, or how to scream "Fica na paragem, chefe!" – I've got your back. Where is your starting suburb?`;
    }
    return res.json({ text: reply });
  }

  try {
    // Construct simplified history from messages
    const contents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    // Generate output utilizing the recommended SDK method
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || "Mano Boy is thinking..." });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Transit guidance engine experienced an issue: " + error.message });
  }
});

// AI Pathfinding Assistant
app.post("/api/transit/plan", async (req, res) => {
  const { from, to } = req.body;
  if (!from || !to) {
    return res.status(400).json({ error: "Origin and Destination required" });
  }

  const client = getGeminiClient();
  const prompt = `Plan a candongueiro trip from "${from}" to "${to}" in Luanda, Angola.
Provide a concise step-by-step itinerary strictly in a structured format:
{
  "totalPrice": 300,
  "totalDuration": 35,
  "legs": [
    {
      "segment": "Viana to Congolenses",
      "price": 150,
      "approxDuration": 15,
      "sign": "Double Finger Tap ✌️",
      "tips": "Hail at the standard Estalagem spot."
    }
  ]
}
If there are no direct candongueiros, split it into 2 legs (e.g., changing at Congolenses or São Paulo - this is how Luanda commute is done!). Return ONLY valid JSON that conforms to this structure.`;

  if (!client) {
    // Intelligent mock response
    let totalPrice = 300;
    let totalDuration = 35;
    let legs = [
      {
        segment: `${from} ➔ Congolenses`,
        price: 150,
        approxDuration: 18,
        sign: "Double Finger Tap ✌️",
        tips: "Extremely busy hub. Keep your phone tucked securely in your pocket."
      },
      {
        segment: `Congolenses ➔ ${to}`,
        price: 150,
        approxDuration: 17,
        sign: to.toLowerCase().includes("mutamba") ? "Downward Pointer 👇" : "High Wave ☝️",
        tips: "Pay the Cobrador as soon as the taxi moves to avoid terminal rush."
      }
    ];

    if (from.toLowerCase() === "viana" && to.toLowerCase() === "mutamba") {
      totalPrice = 300;
      totalDuration = 45;
      legs = [
        {
          segment: "Viana ➔ Congolenses (Avenue Deolinda Rodrigues)",
          price: 150,
          approxDuration: 25,
          sign: "Double Finger Tap ✌️",
          tips: "Board near Viana Estalagem. Ensure you get on real blue-and-white vans."
        },
        {
          segment: "Congolenses ➔ Mutamba (Baixa)",
          price: 150,
          approxDuration: 20,
          sign: "Downward Pointer 👇",
          tips: "Point down repeatedly at the corner. Let the Cobrador know you have a change note."
        }
      ];
    } else if (from.toLowerCase() === "cazenga" && to.toLowerCase() === "sao paulo") {
      totalPrice = 150;
      totalDuration = 18;
      legs = [
        {
          segment: "Cazenga Hub ➔ São Paulo Commercial Market",
          price: 150,
          approxDuration: 18,
          sign: "Form a Cross with Fingers 🤞",
          tips: "Very short route, usually quick but watch for market hours traffic density."
        }
      ];
    }

    return res.json({ totalPrice, totalDuration, legs });
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    res.json(parsed);
  } catch (err: any) {
    console.error("Gemini planning failed, returning mock:", err);
    // fallback
    res.json({
      totalPrice: 300,
      totalDuration: 40,
      legs: [
        {
          segment: `${from} to Congolenses`,
          price: 150,
          approxDuration: 20,
          sign: "Walking Tap ✌️",
          tips: "Ask the driver 'Dá para Congolenses?'"
        },
        {
          segment: `Congolenses to ${to}`,
          price: 150,
          approxDuration: 20,
          sign: "Downward pointer 👇",
          tips: "Stay sharp at the transfer spot."
        }
      ]
    });
  }
});

async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev server mounted as middleware");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Urban Kinetic Transit full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

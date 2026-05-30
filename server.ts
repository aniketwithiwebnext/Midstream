import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON body parsing
app.use(express.json());

// Initialize Gemini client using the recommended modern SDK
const apiKey = process.env.GEMINI_API_KEY || "AIzaSyCLKX2tohQTHF9Gk06XqqlT-tXUjVSOYBU";
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// System instruction for the chatbot to maintain role identity and domain expertise
const CHATBOT_SYSTEM_INSTRUCTION = `You are the Virtual Assistant for Midstream Pipeline, a premier pipeline and energy infrastructure services company based in Bradenton, Florida. 

Your objective is to provide professional, technical yet accessible support to visitors, answer questions about our services, safety culture, projects, and capture leads by encouraging them to contact our team or request a quote.

Here is essential information about Midstream Pipeline:
- **Location:** Bradenton, Florida
- **Phone:** (303) 916-5910
- **Email:** funsho.oshunleti@gmail.com
- **Services offered:** 
  1. Pipeline Construction (natural gas, liquid petroleum, station work, gathering systems)
  2. Pipeline Maintenance (right-of-way service, anomaly repairs, recoating)
  3. Pipeline Inspection (NDT, visual inspection, hydrotesting)
  4. Integrity Management (risk assessment, ILI run correlation, compliance audits)
  5. Energy Infrastructure Support (renewables connection, storage tanks, terminals)
  6. Project Management (engineering oversight, scoping, budget controls)
  7. Consulting Services (regulatory alignment, feasibility studies)
- **Safety Culture:** Safety-first. Strict commitment to OSHA standard, zero-incident safety culture, QA/QC validations, environmental stewardship, and DOT compliance.
- **Key Leadership & Brand:** Visually premium, high trust, locally focused in Florida but ready to mobilize nationwide as a Tier 1 provider.

Keep your responses professional, informative, concise (no more than 2-3 short paragraphs), and friendly. Always offer to help them connect with a representative if they want to discuss a specific project or request a quote.`;

// Chat endpoint proxies requests to Gemini securely
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    // Format chat history for contents parameter model
    const contents: any[] = [];
    
    // Process historic messages if provided
    if (history && Array.isArray(history)) {
      history.forEach((msg: { role: string; text: string }) => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        });
      });
    }
    
    // Add active prompt
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: CHATBOT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I apologize, but I am unable to generate a response at this time. Please reach out to our team at (303) 916-5910.";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({ 
      error: "Failed to communicate with our virtual assistant.",
      details: error.message || "Unknown error"
    });
  }
});

// Contact Lead Endpoint (simulated logging, fits standard secure patterns)
app.post("/api/contact", (req, res) => {
  const { name, company, email, phone, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required fields." });
  }
  
  console.log(`[Lead Captured] ${name} of ${company || "No Company"} has sent an inquiry. Contact: ${email} | ${phone || "No Phone"}. Message: ${message}`);
  
  res.json({ 
    success: true, 
    message: "Thank you for reaching out to Midstream Pipeline. Our team in Bradenton, Florida will contact you shortly." 
  });
});

// Configure Vite as Middleware or serve static assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server mounted");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving compiled static assets from: " + distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

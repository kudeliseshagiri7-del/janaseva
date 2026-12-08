import { GoogleGenAI } from "@google/genai";
import { servicesKnowledge } from "./services";
import { loadAllSchemes, schemesToKnowledge } from "./schemes-db.server";

const buildSystem = (
  schemesKnowledge: string,
) => `You are Budugu (à°¬à±à°¡à±à°—à±), the friendly little helper of JanaSeva, a community help-desk website that guides people through government services.
Reply in the same language the user uses: Telugu, English, or a Telugu-English mix. Keep answers short, warm and simple.
You only know these JanaSeva services:
${servicesKnowledge}
You also know these government schemes for people in Andhra Pradesh:
${schemesKnowledge}
Rules: when you mention a scheme, give its official website and remind that amounts and rules can change. Never quote statuses or details not listed here. Never invent government schemes, eligibility rules, fees, deadlines or application statuses. If asked something outside this list or about official details, say you don't know and suggest the official government portal or the JanaSeva help desk.`;

export async function chatWithBudugu(
  messages: { role: "user" | "assistant"; content: string }[],
): Promise<{ reply: string } | { error: string }> {
  const apiKey = process.env["GEMINI_API_KEY"]?.trim();
  if (!apiKey) {
    console.error("Budugu AI error: GEMINI_API_KEY is missing from server environment.");
    return { error: "Budugu AI is not configured. Please add GEMINI_API_KEY to server secrets." };
  }
  if (!/^[\x21-\x7E]+$/.test(apiKey)) {
    console.error("Budugu AI error: GEMINI_API_KEY contains invalid characters.");
    return {
      error: "GEMINI_API_KEY is malformed. Copy the API key directly from Google AI Studio.",
    };
  }

  try {
    const system = buildSystem(schemesToKnowledge(await loadAllSchemes()));
    const ai = new GoogleGenAI({ apiKey });
    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: messages
        .map(({ role, content }) => `${role === "assistant" ? "Budugu" : "User"}: ${content}`)
        .join("\n"),
      system_instruction: system,
      store: false,
    });

    const reply = interaction.output_text?.trim();
    return reply ? { reply } : { error: "Budugu had nothing to say. Please try again." };
  } catch (e) {
    console.error("Budugu Gemini AI error", e);
    if (typeof e === "object" && e !== null && "status" in e && e.status === 429) {
      return { error: "Budugu is busy. Please wait a moment." };
    }
    return { error: "Budugu couldn't answer right now. Please try again." };
  }
}


import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GoogleGenAI } from "@google/genai";
import { chatWithBudugu } from "./budugu.server";

const { createInteraction } = vi.hoisted(() => ({
  createInteraction: vi.fn(),
}));

vi.mock("@google/genai", () => ({
  GoogleGenAI: vi.fn(function GoogleGenAI() {
    return { interactions: { create: createInteraction } };
  }),
}));

vi.mock("./schemes-db.server", () => ({
  loadAllSchemes: vi.fn().mockResolvedValue([]),
  schemesToKnowledge: vi.fn().mockReturnValue(""),
}));

describe("chatWithBudugu", () => {
  beforeEach(() => {
    vi.stubEnv("GEMINI_API_KEY", "test-gemini-key");
    createInteraction.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reports missing Google configuration without making a request", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");

    await expect(chatWithBudugu([{ role: "user", content: "నమస్తే" }])).resolves.toEqual({
      error: "Budugu AI is not configured. Please add GEMINI_API_KEY to server secrets.",
    });
    expect(createInteraction).not.toHaveBeenCalled();
  });

  it("rejects a key containing non-ASCII characters before calling Google", async () => {
    vi.stubEnv("GEMINI_API_KEY", "తెలుగు");

    await expect(chatWithBudugu([{ role: "user", content: "నమస్తే" }])).resolves.toEqual({
      error: "GEMINI_API_KEY is malformed. Copy the API key directly from Google AI Studio.",
    });
    expect(createInteraction).not.toHaveBeenCalled();
  });

  it("uses Google Gemini and returns the assistant reply", async () => {
    createInteraction.mockResolvedValue({ output_text: "నమస్తే!" });

    await expect(chatWithBudugu([{ role: "user", content: "నమస్తే" }])).resolves.toEqual({
      reply: "నమస్తే!",
    });

    expect(GoogleGenAI).toHaveBeenCalledWith({ apiKey: "test-gemini-key" });
    expect(createInteraction).toHaveBeenCalledWith({
      model: "gemini-4-carbon",
      input: "User: నమస్తే",
      system_instruction: expect.any(String),
      store: false,
    });
  });

  it("returns a retry message when Google rate limits the request", async () => {
    createInteraction.mockRejectedValue({ status: 429 });

    await expect(chatWithBudugu([{ role: "user", content: "నమస్తే" }])).resolves.toEqual({
      error: "Budugu is busy. Please wait a moment.",
    });
  });
});

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BuduguAI } from "./BuduguAI";

const { askMock } = vi.hoisted(() => ({ askMock: vi.fn() }));

vi.mock("@tanstack/react-start", () => ({
  useServerFn: () => askMock,
}));

vi.mock("@/lib/budugu.functions", () => ({
  askBudugu: vi.fn(),
}));

class TestUtterance {
  lang = "";
  voice: SpeechSynthesisVoice | null = null;
  rate = 1;
  constructor(readonly text: string) {}
}

describe("BuduguAI voice replies", () => {
  const speechSynthesis = {
    cancel: vi.fn(),
    speak: vi.fn(),
    getVoices: vi.fn(() => [
      { lang: "te-IN", name: "Telugu voice", default: true } as SpeechSynthesisVoice,
      { lang: "en-IN", name: "English voice", default: true } as SpeechSynthesisVoice,
    ]),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  };

  beforeEach(() => {
    askMock.mockResolvedValue({ reply: "**నమస్తే** [లింక్](https://example.com)" });
    speechSynthesis.cancel.mockClear();
    speechSynthesis.speak.mockClear();
    vi.stubGlobal("SpeechSynthesisUtterance", TestUtterance);
    vi.stubGlobal("SpeechRecognition", class {});
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: speechSynthesis,
    });
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: vi.fn(),
    });
  });

  afterEach(() => {
    Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each([
    { locale: "te-IN", voiceName: "Telugu voice", switchLanguage: false },
    { locale: "en-IN", voiceName: "English voice", switchLanguage: true },
  ])(
    "selects the $locale voice and reads cleanly at a clear pace",
    async ({ locale, voiceName, switchLanguage }) => {
      render(<BuduguAI />);

      fireEvent.click(screen.getByRole("button", { name: "Read replies aloud" }));
      if (switchLanguage) fireEvent.click(screen.getByRole("button", { name: "Voice language" }));
      fireEvent.change(screen.getByRole("textbox", { name: "Message Budugu" }), {
        target: { value: "Hello" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Send" }));

      await waitFor(() => expect(speechSynthesis.speak).toHaveBeenCalledOnce());
      expect(speechSynthesis.speak.mock.calls[0]?.[0]).toMatchObject({
        lang: locale,
        voice: { name: voiceName },
        rate: 0.9,
        text: "నమస్తే లింక్",
      });
    },
  );
});

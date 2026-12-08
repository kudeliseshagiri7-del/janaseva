import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import type React from "react";
import { Mic, MicOff, Send, Trash2, Volume2, VolumeX, X, RotateCcw, MessageCircle, Sparkles, ChevronRight, Palette } from "lucide-react";
import { askBudugu } from "@/lib/budugu.functions";
import { useLang } from "@/lib/lang";
import { BuduguFace, MOODS, type BuduguMood } from "./BuduguFace";

type Msg = { role: "user" | "assistant"; content: string };
type Lang = "te-IN" | "en-IN";

const QUICK: { te: string; en: string }[] = [
  { te: "జనసేవను ఎలా ఉపయోగించాలి?", en: "How can I use JanaSeva?" },
  { te: "ప్రభుత్వ సేవ కనుగొనడంలో సహాయం చేయండి.", en: "Help me find a government service." },
  { te: "అందుబాటులో ఉన్న సేవలు వివరించండి.", en: "Explain available services." },
  { te: "రైతుల కోసం ఏ పథకాలు ఉన్నాయి?", en: "Which schemes are there for farmers?" },
  { te: "తల్లికి వందనం పథకం గురించి చెప్పు", en: "Tell me about the Thalliki Vandanam scheme" },
  { te: "ఆదాయ ధృవీకరణ పత్రానికి ఏ పత్రాలు కావాలి?", en: "Which documents do I need for an income certificate?" },
  { te: "సేవకు ఎలా దరఖాస్తు చేయాలి?", en: "How do I apply for a service?" },
];

type SpeechRec = {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

function getRecognition(): (new () => SpeechRec) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  return ((w["SpeechRecognition"] ?? w["webkitSpeechRecognition"]) as (new () => SpeechRec) | undefined) ?? null;
}

function getSpeechVoice(voices: SpeechSynthesisVoice[], lang: Lang) {
  const locale = lang.toLowerCase();
  const language = locale.split("-")[0];
  const matching = voices.filter((voice) => voice.lang.toLowerCase().split("-")[0] === language);
  return (
    matching.find((voice) => voice.lang.toLowerCase() === locale && voice.default) ??
    matching.find((voice) => voice.lang.toLowerCase() === locale) ??
    matching.find((voice) => voice.default) ??
    matching[0]
  );
}

function cleanSpeechText(text: string) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[*_~#`>]/g, "")
    .replace(/^\s*[-+]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function BuduguAI() {
  const ask = useServerFn(askBudugu);
  const { mode } = useLang();
  const t = (te: string, en: string) => (mode === "te" ? te : en);
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lang, setLang] = useState<Lang>("te-IN");
  const [listening, setListening] = useState(false);
  const [speak, setSpeak] = useState(false);
  const [voiceOk, setVoiceOk] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const recRef = useRef<SpeechRec | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVoiceOk(!!getRecognition());
  }, []);
  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;
    const updateVoices = () => setVoices(synth.getVoices());
    updateVoices();
    synth.addEventListener("voiceschanged", updateVoices);
    return () => synth.removeEventListener("voiceschanged", updateVoices);
  }, []);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading]);
  useEffect(() => () => {
    recRef.current?.stop();
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
  }, []);

  function say(text: string) {
    if (!speak || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(cleanSpeechText(text));
    const availableVoices = voices.length > 0 ? voices : window.speechSynthesis.getVoices();
    const voice = getSpeechVoice(availableVoices, lang);
    u.lang = lang;
    u.voice = voice ?? null;
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  async function send(history: Msg[]) {
    setMsgs(history);
    setLoading(true);
    setError(null);
    try {
      const res = await ask({ data: { messages: history.slice(-20) } });
      if ("error" in res) setError(res.error);
      else {
        setMsgs([...history, { role: "assistant", content: res.reply }]);
        say(res.reply);
      }
    } catch {
      setError("Couldn't reach Budugu. Check your connection and retry.");
    } finally {
      setLoading(false);
    }
  }

  function submit(text: string) {
    const t = text.trim();
    if (!t || loading) return;
    setInput("");
    void send([...msgs, { role: "user", content: t.slice(0, 2000) }]);
  }

  function toggleMic() {
    const R = getRecognition();
    if (!R) return;
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const r = new R();
    r.lang = lang;
    r.interimResults = false;
    r.onresult = (e) => {
      const t = e.results[0]?.[0]?.transcript ?? "";
      if (t) setInput((p) => (p ? p + " " : "") + t);
    };
    r.onend = () => setListening(false);
    r.onerror = () => {
      setListening(false);
      setError("Microphone unavailable. Please allow mic access or type instead.");
    };
    recRef.current = r;
    setListening(true);
    r.start();
  }

  const [menuOpen, setMenuOpen] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);
  const [mood, setMood] = useState<BuduguMood>("happy");
  const moodInfo = MOODS.find((m) => m.id === mood) ?? MOODS[0]!;

  function openChat(prompt?: string) {
    setMenuOpen(false);
    setOpen(true);
    if (prompt) submit(prompt);
  }

  return (
    <div className="fixed right-3 bottom-3 z-50 flex flex-col items-end select-none sm:right-5 sm:bottom-5">
      {/* Glass chat drawer */}
      <div
        role="dialog"
        aria-label="Budugu AI chat"
        className={`mb-4 flex max-h-[70vh] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border bg-card/90 shadow-2xl backdrop-blur-xl transition-all duration-300 sm:w-[380px] ${
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none absolute bottom-20 translate-y-4 scale-95 opacity-0"
        }`}
      >
        <header className="flex items-center gap-2.5 border-b bg-linear-to-r from-budugu-indigo/10 via-budugu-violet/10 to-transparent px-4 py-3">
          <span className="size-2.5 shrink-0 animate-pulse rounded-full bg-budugu-online" />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              Budugu AI Assistant
              <span className="rounded-md bg-budugu-indigo/15 px-1.5 py-0.5 text-[10px] font-medium text-budugu-indigo">{moodInfo.label.split(" ")[0]}</span>
            </p>
            <p className="text-[11px] text-muted-foreground">{loading ? "Thinking…" : "Online · Telugu & English Ready"}</p>
          </div>
          <button onClick={() => setSpeak((v) => !v)} aria-label={speak ? "Turn off voice replies" : "Read replies aloud"} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
            {speak ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          </button>
          <button onClick={() => { setMsgs([]); setError(null); }} aria-label="Clear chat" className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
            <Trash2 className="size-4" />
          </button>
          <button onClick={() => setOpen(false)} aria-label="Close chat drawer" className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <X className="size-4" />
          </button>
        </header>

        <div className="h-80 space-y-3 overflow-y-auto p-3.5 text-sm">
          <Bot>{mode === "te" ? <>నమస్తే! 👋 నేను మీ <strong>బుడుగు AI</strong>. జనసేవ సేవలు, ప్రభుత్వ పథకాల గురించి తెలుగులో లేదా ఇంగ్లీషులో అడగండి!</> : <>Namaste! 👋 I'm your <strong>Budugu AI</strong>. Ask about JanaSeva services and government schemes in Telugu or English!</>}</Bot>
          {msgs.length === 0 && (
            <div className="flex flex-wrap gap-2 pl-8">
              {QUICK.map((p) => p[mode]).map((q) => (
                <button key={q} onClick={() => submit(q)} data-testid="chat-quick-prompt" className="rounded-full border border-budugu-indigo/30 px-3 py-1.5 text-left text-xs hover:bg-budugu-indigo/10">{q}</button>
              ))}
            </div>
          )}
          {msgs.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-budugu-indigo px-3 py-2 text-budugu-on-indigo">{m.content}</div>
              </div>
            ) : (
              <Bot key={i}>
                <div className="prose prose-sm max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ul]:list-disc [&_ul]:pl-4">
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              </Bot>
            ),
          )}
          {loading && (
            <Bot>
              <span className="flex items-center gap-1 py-1" aria-label="Budugu is typing">
                <span className="budugu-dot" /><span className="budugu-dot [animation-delay:.15s]" /><span className="budugu-dot [animation-delay:.3s]" />
              </span>
            </Bot>
          )}
          {error && (
            <div className="flex items-center justify-between gap-2 rounded-xl bg-destructive/10 p-2 text-xs text-destructive">
              <span>{error}</span>
              {msgs.at(-1)?.role === "user" && (
                <button onClick={() => void send(msgs)} className="flex shrink-0 items-center gap-1 font-semibold"><RotateCcw className="size-3" /> Retry</button>
              )}
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form onSubmit={(e) => { e.preventDefault(); submit(input); }} className="border-t bg-muted/50 p-2.5">
          <div className="flex items-center gap-1.5 rounded-2xl border bg-card px-2 py-1.5 focus-within:border-budugu-indigo">
            {voiceOk && (
              <>
                <button type="button" onClick={() => setLang((l) => (l === "te-IN" ? "en-IN" : "te-IN"))} className="shrink-0 rounded-lg bg-muted px-1.5 py-1 text-[11px] font-semibold" aria-label="Voice language">{lang === "te-IN" ? "తె" : "EN"}</button>
                <button type="button" onClick={toggleMic} aria-label={listening ? "Stop listening" : "Speak"} className={`shrink-0 rounded-lg p-1.5 ${listening ? "animate-pulse bg-destructive text-destructive-foreground" : "text-muted-foreground hover:bg-muted"}`}>
                  {listening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
                </button>
              </>
            )}
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type message or Telugu lo adagandi..." aria-label="Message Budugu" maxLength={2000} className="min-w-0 flex-1 bg-transparent px-1 text-sm outline-hidden" />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send" className="shrink-0 rounded-xl bg-budugu-indigo p-1.5 text-budugu-on-indigo disabled:opacity-40">
              <Send className="size-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Quick options menu */}
      <div className={`mb-3 w-64 origin-bottom-right rounded-3xl border bg-card/95 p-2.5 shadow-2xl backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] ${menuOpen && !open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none absolute bottom-20 translate-y-3 scale-90 opacity-0"}`}>
        <div className="mb-1.5 flex items-center justify-between border-b px-2.5 py-1.5">
          <span className="text-[11px] font-semibold text-muted-foreground">{t("బుడుగు త్వరిత ఎంపికలు", "Budugu Quick Options")}</span>
          <span className="rounded-full bg-budugu-online/15 px-1.5 py-0.5 text-[10px] font-medium text-budugu-online">Active</span>
        </div>
        <MenuItem icon={<MessageCircle className="size-4" />} tone="indigo" title="💬 Chat Cheyandi" sub={t("బుడుగు చాట్ తెరవండి", "Open Budugu AI Chat Window")} onClick={() => openChat()} />
        {voiceOk && <MenuItem icon={<Mic className="size-4" />} tone="rose" title={`🎤 ${t("వాయిస్ మోడ్", "Voice Mode")}`} sub={t("మీ ప్రశ్న చెప్పండి", "Speak your question")} onClick={() => { openChat(); toggleMic(); }} />}
        <MenuItem icon={<Sparkles className="size-4" />} tone="amber" title={`✨ ${t("త్వరిత ప్రశ్నలు", "Quick Prompts")}`} sub={t("తక్షణ సూచనలు", "Instant smart suggestions")} onClick={() => setShowPrompts((v) => !v)} trailing={<ChevronRight className={`size-3.5 transition-transform ${showPrompts ? "rotate-90" : ""}`} />} />
        {showPrompts && (
          <div className="ml-4 space-y-1 border-l-2 border-budugu-amber/50 py-1 pr-1 pl-2">
            {QUICK.map((p) => p[mode]).map((q) => (
              <button key={q} onClick={() => openChat(q)} data-testid="quick-prompt" className="w-full truncate rounded-xl bg-muted px-2.5 py-1.5 text-left text-[11px] hover:bg-budugu-amber/15">{q}</button>
            ))}
          </div>
        )}
        <MenuItem icon={<Palette className="size-4" />} tone="emerald" title="🎨 Avatar Mood / Theme" sub={`Current: ${moodInfo.label}`} onClick={() => setMood(MOODS[(MOODS.indexOf(moodInfo) + 1) % MOODS.length]!.id)} trailing={<span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">Switch</span>} />
      </div>

      {/* Launcher */}
      <div className="flex items-center gap-2">
        {!open && !menuOpen && (
          <button onClick={() => setMenuOpen(true)} className="hidden items-center gap-1.5 rounded-full border bg-card/95 px-3 py-1 text-[11px] font-medium shadow-lg backdrop-blur-md hover:border-budugu-indigo sm:flex">
            <span className="size-1.5 animate-ping rounded-full bg-budugu-indigo" />
            {t("బుడుగును నొక్కండి!", "Click Budugu!")} 👋
          </button>
        )}
        <button
          onClick={() => (open ? setOpen(false) : setMenuOpen((v) => !v))}
          aria-label={open || menuOpen ? "Close Budugu AI" : "Chat with Budugu AI"}
          className="budugu-float-sm relative grid size-11 place-items-center rounded-full focus:outline-hidden"
        >
          {listening && <span className="budugu-ring absolute inset-0 rounded-full border-2 border-destructive" />}
          <BuduguFace className="size-11" mood={mood} thinking={loading} />
        </button>
      </div>
    </div>
  );
}

function Bot({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-linear-to-tr from-budugu-indigo to-budugu-violet text-[10px] font-bold text-budugu-on-indigo">B</span>
      <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-3 py-2 leading-relaxed">{children}</div>
    </div>
  );
}

const TONES = {
  indigo: "bg-budugu-indigo/15 text-budugu-indigo",
  rose: "bg-destructive/15 text-destructive",
  amber: "bg-budugu-amber/15 text-budugu-amber",
  emerald: "bg-budugu-online/15 text-budugu-online",
};

function MenuItem({ icon, tone, title, sub, onClick, trailing }: { icon: React.ReactNode; tone: keyof typeof TONES; title: string; sub: string; onClick: () => void; trailing?: React.ReactNode }) {
  return (
    <button onClick={onClick} className="group flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-muted">
      <span className={`grid size-8 shrink-0 place-items-center rounded-xl transition-transform group-hover:scale-110 ${TONES[tone]}`}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold">{title}</span>
        <span className="block truncate text-[10px] text-muted-foreground">{sub}</span>
      </span>
      {trailing}
    </button>
  );
}

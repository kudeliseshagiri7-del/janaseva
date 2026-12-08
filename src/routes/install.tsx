import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Copy, Download, Info, Smartphone, Share, Monitor } from "lucide-react";
import { BiInline } from "@/lib/lang";

export const Route = createFileRoute("/install")({
  head: () => ({
    meta: [
      { title: "Download JanaSeva App" },
      {
        name: "description",
        content: "Install the JanaSeva AI app on your phone, tablet or computer.",
      },
    ],
  }),
  component: InstallPage,
});

type PromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

function detectIos() {
  const ua = navigator.userAgent;
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

function detectStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as { standalone?: boolean }).standalone === true
  );
}

/** Lovable preview hosts and the editor iframe can never offer a real install. */
function detectPreview() {
  if (window.self !== window.top) return true;
  const host = window.location.hostname.toLowerCase();
  const first = host.split(".")[0] ?? "";
  return (
    /^(id-preview|preview)(?:-[a-z0-9]+)?--/.test(first) ||
    host === "localhost" ||
    host === "127.0.0.1"
  );
}

function InstallPage() {
  const [evt, setEvt] = useState<PromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [preview, setPreview] = useState(false);
  const [ios, setIos] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPreview(detectPreview());
    setIos(detectIos());
    if (detectStandalone()) setInstalled(true);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvt(e as PromptEvent);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!evt) {
      setShowSteps(true);
      return;
    }
    try {
      await evt.prompt();
      const choice = await evt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      setShowSteps(true);
    }
    setEvt(null);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setShowSteps(true);
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:py-14">
      <div className="rounded-3xl border bg-card/90 p-6 sm:p-8 shadow-sm">
        <img
          src="/icon-192.png"
          alt="JanaSeva AI"
          width={96}
          height={96}
          className="size-24 rounded-2xl border"
        />
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
          <BiInline te="జనసేవ యాప్ డౌన్‌లోడ్" en="Download JanaSeva App" />
        </h1>
        <p className="mt-2 text-muted-foreground">
          <BiInline
            te="మీ ఫోన్, ట్యాబ్ లేదా కంప్యూటర్‌లో యాప్‌లా ఇన్‌స్టాల్ చేసుకోండి."
            en="Install it like an app on your phone, tablet or computer."
          />
        </p>

        {installed ? (
          <p className="mt-6 rounded-xl bg-accent p-4 font-semibold">
            <BiInline
              te="యాప్ ఇప్పటికే ఇన్‌స్టాల్ అయింది ✅"
              en="App is already installed ✅"
            />
          </p>
        ) : (
          <>
            <button
              onClick={install}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
            >
              <Download className="size-5" />
              <BiInline te="ఇన్‌స్టాల్ చేయండి" en="Install App" />
            </button>
            <p className="mt-2 text-xs text-muted-foreground">
              {evt ? (
                <BiInline
                  te="మీ బ్రౌజర్ ఇన్‌స్టాల్‌కు సిద్ధంగా ఉంది — బటన్ నొక్కితే యాప్ వస్తుంది."
                  en="Your browser is ready to install — tap the button."
                />
              ) : (
                <BiInline
                  te="ఈ బ్రౌజర్ ఒక్క బటన్‌తో ఇన్‌స్టాల్ చేయడం లేదు — కింద మార్గం చూడండి."
                  en="This browser has no one-tap install here — use the steps below."
                />
              )}
            </p>
          </>
        )}

        {preview && !installed && (
          <div className="mt-6 flex gap-3 rounded-xl border border-dashed bg-muted/60 p-4 text-sm">
            <Info className="size-5 shrink-0" />
            <div className="space-y-2">
              <p>
                <BiInline
                  te="ఇది ఇంకా పబ్లీష్ అవ్వని ప్రీవ్యూ లింక్. ఇక్కడ ఇన్‌స్టాల్ బటన్ పని చేయదు — యాప్ పబ్లీష్ అయ్యాక దాని లింక్‌ను ఫోన్ బ్రౌజర్‌లో తెరిచి ఇన్‌స్టాల్ చేయాలి."
                  en="This is a preview link that is not published yet, so install cannot run here. Publish the app, then open its link in your phone browser and install."
                />
              </p>
              <button
                onClick={copyLink}
                className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-xs font-semibold"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                <BiInline
                  te={copied ? "కాపీ అయింది" : "లింక్ కాపీ చేయండి"}
                  en={copied ? "Copied" : "Copy this link"}
                />
              </button>
            </div>
          </div>
        )}

        {showSteps && !installed && (
          <div className="mt-6 space-y-4 rounded-xl bg-muted/60 p-4 text-sm">
            <p className="font-semibold">
              <BiInline te="ఇన్‌స్టాల్ చేసే మార్గాలు" en="How to install" />
            </p>
            <div className="flex gap-3">
              <Smartphone className="size-5 shrink-0" />
              <p>
                <b>
                  {ios ? "iPhone / iPad (Safari)" : "Android / Chrome"}
                </b>
                {ios ? (
                  <BiInline
                    te="Share బటన్ → 'Add to Home Screen' → Add."
                    en="Share button → 'Add to Home Screen' → Add."
                  />
                ) : (
                  <BiInline
                    te="⋮ మెనూ → 'Install app' లేదా 'Add to Home screen'."
                    en="⋮ menu → 'Install app' or 'Add to Home screen'."
                  />
                )}
              </p>
            </div>
            <div className="flex gap-3">
              <Share className="size-5 shrink-0" />
              <p>
                <b>
                  {ios ? "Android / Chrome" : "iPhone / iPad (Safari)"}
                </b>
                {ios ? (
                  <BiInline
                    te="⋮ మెనూ → 'Install app' లేదా 'Add to Home screen'."
                    en="⋮ menu → 'Install app' or 'Add to Home screen'."
                  />
                ) : (
                  <BiInline
                    te="Share బటన్ → 'Add to Home Screen' → Add."
                    en="Share button → 'Add to Home Screen' → Add."
                  />
                )}
              </p>
            </div>
            <div className="flex gap-3">
              <Monitor className="size-5 shrink-0" />
              <p>
                <b>Desktop</b>{" "}
                <BiInline
                  te="అడ్రెస్ బార్‌లోని ఇన్‌స్టాల్ చిహ్నం, లేదా ⋮ → Apps → Install."
                  en="The install icon in the address bar, or ⋮ → Apps → Install."
                />
              </p>
            </div>
          </div>
        )}

        {!showSteps && !installed && (
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex gap-3">
              <Smartphone className="size-5 shrink-0" />
              <p>
                <b>Android / Chrome:</b>{" "}
                <BiInline
                  te="పైన బటన్ నొక్कండి, లేదా ⋮ మెనూ → 'Install app' / 'Add to Home screen'."
                  en="Tap the button above, or ⋮ menu → 'Install app' / 'Add to Home screen'."
                />
              </p>
            </div>
            <div className="flex gap-3">
              <Share className="size-5 shrink-0" />
              <p>
                <b>iPhone / iPad (Safari):</b>{" "}
                <BiInline
                  te="Share బటన్ → 'Add to Home Screen'."
                  en="Share button → 'Add to Home Screen'."
                />
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

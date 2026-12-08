import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BiInline } from "@/lib/lang";
import { useAuth } from "@/hooks/use-auth";

const items = [
  { to: "/", te: "హోమ్", en: "Home", exact: true },
  { to: "/services", te: "సేవలు", en: "Services" },
  { to: "/schemes", te: "పథకాలు", en: "Schemes" },
  { to: "/about", te: "మా గురించి", en: "About" },
  { to: "/install", te: "యాప్ డౌన్‌లోడ్", en: "Get App" },
] as const;

export function SiteHeader() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const link = "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium hover:bg-accent";
  const links = (onClick?: () => void) => (
    <>
      {items.map((i) => (
        <Link key={i.to} to={i.to} onClick={onClick} className={link} activeOptions={{ exact: "exact" in i }} activeProps={{ className: "bg-accent" }}>
          <BiInline te={i.te} en={i.en} />
        </Link>
      ))}
      <Link to={user ? "/profile" : "/login"} onClick={onClick} className="whitespace-nowrap rounded-full bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground">
        {user ? <BiInline te="ప్రొఫైల్" en="Profile" /> : <BiInline te="లాగిన్" en="Login" />}
      </Link>
    </>
  );
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:py-3">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <img src="/janaseva-logo.png" alt="JanaSeva AI" className="h-10 w-auto sm:h-12" width={1536} height={1024} />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">{links()}</nav>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full hover:bg-accent md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t bg-background px-4 py-3 md:hidden">{links(() => setOpen(false))}</nav>
      )}
    </header>
  );
}

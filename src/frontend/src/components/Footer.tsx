import { Globe } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const caffeineSrc = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer
      className="border-t border-border py-10 mt-auto"
      style={{ background: "oklch(0.085 0.008 240)" }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid sm:grid-cols-3 gap-8 items-start">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.85 0.14 195), oklch(0.52 0.22 295))",
                }}
              >
                <Globe className="w-3.5 h-3.5 text-white" />
              </div>
              <span
                className="font-black tracking-widest text-sm"
                style={{
                  color: "oklch(0.85 0.14 195)",
                  letterSpacing: "0.2em",
                }}
              >
                NEXUS
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Nexus Gaming Hub</p>
          </div>

          <nav className="flex flex-wrap gap-4 justify-center">
            {["Support", "FAQ", "Privacy", "Terms", "Contact"].map((l) => (
              <span
                key={l}
                className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
              >
                {l}
              </span>
            ))}
          </nav>

          <div className="text-right space-y-2">
            <div className="flex justify-end gap-3">
              {["𝕏", "Discord", "Twitch"].map((s) => (
                <span
                  key={s}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded border border-border hover:border-primary/40 cursor-pointer"
                >
                  {s}
                </span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              © {year}. Built with ❤️ using{" "}
              <a
                href={caffeineSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

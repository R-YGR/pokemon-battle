import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Globe, User } from "lucide-react";
import type { TabId } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const NAV_LINKS: { id: TabId; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "library", label: "Library" },
  { id: "stats", label: "Stats" },
  { id: "leaderboard", label: "Leaderboards" },
];

interface HeaderProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success" && !!identity;
  const principal = identity?.getPrincipal().toString();
  const shortPrincipal = principal ? `${principal.slice(0, 5)}...` : "";

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border"
      style={{
        background: "oklch(0.085 0.008 240 / 0.95)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.85 0.14 195), oklch(0.52 0.22 295))",
            }}
          >
            <Globe className="w-4 h-4 text-white" />
          </div>
          <span
            className="text-lg font-black tracking-widest"
            style={{ color: "oklch(0.85 0.14 195)", letterSpacing: "0.2em" }}
          >
            NEXUS
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.id}
              data-ocid={`nav.${link.id}.link`}
              onClick={() => onTabChange(link.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all relative ${
                activeTab === link.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
              {activeTab === link.id && (
                <span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-3/4 rounded-full"
                  style={{
                    background: "oklch(0.85 0.14 195)",
                    boxShadow: "0 0 8px oklch(0.85 0.14 195)",
                  }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border"
              style={{ background: "oklch(0.14 0.012 240)" }}
            >
              <Avatar className="w-6 h-6">
                <AvatarFallback
                  className="text-xs font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.85 0.14 195), oklch(0.52 0.22 295))",
                    color: "white",
                  }}
                >
                  <User className="w-3 h-3" />
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground hidden sm:block">
                {shortPrincipal}
              </span>
              <button
                type="button"
                data-ocid="header.logout.button"
                onClick={clear}
                className="text-xs text-muted-foreground hover:text-foreground ml-1 transition-colors"
              >
                ✕
              </button>
            </div>
          ) : (
            <Button
              data-ocid="header.login.button"
              size="sm"
              onClick={login}
              disabled={loginStatus === "logging-in"}
              className="font-semibold text-sm"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.85 0.14 195), oklch(0.52 0.22 295))",
                color: "oklch(0.08 0.008 240)",
                border: "none",
                boxShadow: "0 0 20px oklch(0.85 0.14 195 / 0.3)",
              }}
            >
              {loginStatus === "logging-in" ? "Connecting..." : "Connect"}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

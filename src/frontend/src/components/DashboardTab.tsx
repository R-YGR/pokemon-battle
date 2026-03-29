import { BarChart2, BookOpen, Medal, Star, Trophy } from "lucide-react";
import { motion } from "motion/react";
import type { TabId } from "../App";
import { useGetLeaderboard } from "../hooks/useQueries";

const SAMPLE_GAMES = [
  { title: "Cyberpunk 2077", status: "Playing", cover: "🎮" },
  { title: "Elden Ring", status: "Completed", cover: "⚔️" },
  { title: "Apex Legends", status: "Playing", cover: "🔫" },
  { title: "Starfield", status: "Backlog", cover: "🚀" },
];

const SAMPLE_STATS = [
  { label: "K/D Ratio", value: "3.42", sub: "+0.12 this week" },
  { label: "Hours Played", value: "1,247", sub: "across all games" },
  { label: "Win Rate", value: "68%", sub: "last 30 days" },
];

const ACHIEVEMENTS = [
  { icon: "🏆", name: "Elite Sniper" },
  { icon: "⚡", name: "Speed Demon" },
  { icon: "🌟", name: "Legend Status" },
  { icon: "🎯", name: "Sharpshooter" },
];

const MILESTONES = [
  {
    icon: <Trophy className="w-5 h-5" />,
    label: "1000 Kills Achieved",
    color: "oklch(0.85 0.14 195)",
  },
  {
    icon: <Star className="w-5 h-5" />,
    label: "Platinum League",
    color: "oklch(0.52 0.22 295)",
  },
  {
    icon: <Medal className="w-5 h-5" />,
    label: "#1 Weekly Rank",
    color: "oklch(0.85 0.18 80)",
  },
];

const SAMPLE_TOP = [
  { username: "NeonPhantom", level: BigInt(87) },
  { username: "VortexSlayer", level: BigInt(74) },
  { username: "CyberHawk", level: BigInt(71) },
  { username: "ShadowBolt", level: BigInt(65) },
  { username: "IronFist99", level: BigInt(58) },
];

const MATCH_GAMES = [
  "Apex Legends",
  "Cyberpunk 2077",
  "Elden Ring",
  "Valorant",
  "CoD Warzone",
];

const RANK_COLORS = [
  { bg: "oklch(0.85 0.18 80)", text: "oklch(0.08 0.008 240)" },
  { bg: "oklch(0.7 0.03 240)", text: "oklch(0.08 0.008 240)" },
  { bg: "oklch(0.65 0.1 50)", text: "oklch(0.08 0.008 240)" },
];

interface Props {
  onTabChange: (tab: TabId) => void;
}

export default function DashboardTab({ onTabChange }: Props) {
  const { data: leaderboard = [] } = useGetLeaderboard();
  const topPlayers =
    leaderboard.length > 0 ? leaderboard.slice(0, 5) : SAMPLE_TOP;

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 space-y-20">
      {/* Hero */}
      <section className="grid lg:grid-cols-2 gap-10 items-center min-h-[480px]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border"
            style={{
              borderColor: "oklch(0.85 0.14 195 / 0.4)",
              color: "oklch(0.85 0.14 195)",
              background: "oklch(0.85 0.14 195 / 0.08)",
            }}
          >
            Gaming Hub v2.0
          </div>
          <h1
            className="text-5xl lg:text-6xl font-black uppercase leading-none"
            style={{ letterSpacing: "-0.02em" }}
          >
            LEVEL UP YOUR{" "}
            <span
              className="text-glow-cyan"
              style={{ color: "oklch(0.85 0.14 195)" }}
            >
              GAMING
            </span>{" "}
            EXPERIENCE.
          </h1>
          <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
            Track your stats, manage your library, climb the leaderboards, and
            showcase your achievements — all in one dark, beautiful dashboard.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button
              type="button"
              data-ocid="dashboard.explore.primary_button"
              onClick={() => onTabChange("library")}
              className="px-8 py-3 rounded-lg font-bold text-sm uppercase tracking-wider transition-all hover:scale-105"
              style={{
                background: "oklch(0.85 0.14 195)",
                color: "oklch(0.08 0.008 240)",
                boxShadow:
                  "0 0 30px oklch(0.85 0.14 195 / 0.5), 0 0 60px oklch(0.85 0.14 195 / 0.2)",
              }}
            >
              Explore Library
            </button>
            <button
              type="button"
              data-ocid="dashboard.stats.secondary_button"
              onClick={() => onTabChange("stats")}
              className="px-8 py-3 rounded-lg font-bold text-sm uppercase tracking-wider border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition-all"
            >
              View Stats
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(0.52 0.22 295 / 0.15) 0%, transparent 70%)",
            }}
          />
          <img
            src="/assets/generated/hero-gaming-squad.dim_800x600.png"
            alt="Gaming squad"
            className="w-full h-auto rounded-2xl object-cover relative z-10"
            style={{
              filter: "drop-shadow(0 0 30px oklch(0.52 0.22 295 / 0.4))",
            }}
          />
        </motion.div>
      </section>

      {/* Feature Cards */}
      <section>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-black uppercase tracking-wider mb-8"
        >
          YOUR GAMING HUB
        </motion.h2>
        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="gradient-border rounded-xl p-6 space-y-4"
            style={{ background: "oklch(0.12 0.01 240)" }}
            data-ocid="dashboard.library.card"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: "oklch(0.85 0.14 195 / 0.15)" }}
              >
                <BookOpen
                  className="w-5 h-5"
                  style={{ color: "oklch(0.85 0.14 195)" }}
                />
              </div>
              <div>
                <h3 className="font-bold text-base">Game Library</h3>
                <p className="text-xs text-muted-foreground">Tracker</p>
              </div>
            </div>
            <input
              className="w-full px-3 py-2 rounded-lg text-sm border border-border text-foreground placeholder:text-muted-foreground focus:outline-none"
              style={{ background: "oklch(0.15 0.012 240)" }}
              placeholder="Search games..."
              readOnly
            />
            <div className="space-y-2">
              {SAMPLE_GAMES.map((g) => (
                <div
                  key={g.title}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm flex items-center gap-2">
                    <span>{g.cover}</span>
                    {g.title}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background:
                        g.status === "Playing"
                          ? "oklch(0.85 0.14 195 / 0.15)"
                          : g.status === "Completed"
                            ? "oklch(0.65 0.18 130 / 0.15)"
                            : "oklch(0.52 0.22 295 / 0.15)",
                      color:
                        g.status === "Playing"
                          ? "oklch(0.85 0.14 195)"
                          : g.status === "Completed"
                            ? "oklch(0.65 0.18 130)"
                            : "oklch(0.52 0.22 295)",
                    }}
                  >
                    {g.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="gradient-border rounded-xl p-6 space-y-4"
            style={{ background: "oklch(0.12 0.01 240)" }}
            data-ocid="dashboard.stats.card"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: "oklch(0.52 0.22 295 / 0.15)" }}
              >
                <BarChart2
                  className="w-5 h-5"
                  style={{ color: "oklch(0.52 0.22 295)" }}
                />
              </div>
              <div>
                <h3 className="font-bold text-base">Personal Stats</h3>
                <p className="text-xs text-muted-foreground">Dashboard</p>
              </div>
            </div>
            {SAMPLE_STATS.map((s) => (
              <div key={s.label} className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground">
                    {s.label}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "oklch(0.85 0.14 195)" }}
                  >
                    {s.value}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{s.sub}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="gradient-border rounded-xl p-6 space-y-4"
            style={{ background: "oklch(0.12 0.01 240)" }}
            data-ocid="dashboard.achievements.card"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: "oklch(0.85 0.18 80 / 0.15)" }}
              >
                <Trophy
                  className="w-5 h-5"
                  style={{ color: "oklch(0.85 0.18 80)" }}
                />
              </div>
              <div>
                <h3 className="font-bold text-base">Achievement</h3>
                <p className="text-xs text-muted-foreground">Showcase</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {ACHIEVEMENTS.map((a) => (
                <div
                  key={a.name}
                  className="p-2 rounded-lg text-center space-y-1"
                  style={{ background: "oklch(0.15 0.012 240)" }}
                >
                  <div className="text-2xl">{a.icon}</div>
                  <p className="text-xs font-medium">{a.name}</p>
                </div>
              ))}
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span style={{ color: "oklch(0.85 0.14 195)" }}>68%</span>
              </div>
              <div
                className="h-1.5 rounded-full"
                style={{ background: "oklch(0.22 0.015 240)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: "68%",
                    background:
                      "linear-gradient(90deg, oklch(0.85 0.14 195), oklch(0.52 0.22 295))",
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gradient-border rounded-2xl overflow-hidden"
          style={{ background: "oklch(0.12 0.01 240)" }}
          data-ocid="dashboard.leaderboard.card"
        >
          <div className="p-6 flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase tracking-wider">
              Community Leaderboard
            </h2>
            <button
              type="button"
              data-ocid="dashboard.leaderboard.link"
              onClick={() => onTabChange("leaderboard")}
              className="text-sm font-medium transition-colors"
              style={{ color: "oklch(0.85 0.14 195)" }}
            >
              View All →
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ background: "oklch(0.10 0.008 240)" }}>
                {["Rank", "Player", "Game", "Score", "Level"].map((h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topPlayers.slice(0, 5).map((player, i) => (
                <tr
                  key={player.username}
                  data-ocid={`dashboard.leaderboard.item.${i + 1}`}
                  className="border-t border-border hover:bg-muted/20 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span
                      className="w-7 h-7 rounded-full inline-flex items-center justify-center text-xs font-black"
                      style={{
                        background:
                          i < 3 ? RANK_COLORS[i].bg : "oklch(0.22 0.015 240)",
                        color:
                          i < 3 ? RANK_COLORS[i].text : "oklch(0.72 0.015 240)",
                      }}
                    >
                      {i + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.85 0.14 195), oklch(0.52 0.22 295))",
                        }}
                      >
                        {player.username.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="font-medium">{player.username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">
                    {MATCH_GAMES[i % MATCH_GAMES.length]}
                  </td>
                  <td
                    className="px-6 py-4 font-bold"
                    style={{ color: "oklch(0.85 0.14 195)" }}
                  >
                    {(48000 - i * 4200).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className="px-2 py-1 rounded-full text-xs font-bold"
                      style={{
                        background: "oklch(0.52 0.22 295 / 0.15)",
                        color: "oklch(0.52 0.22 295)",
                        border: "1px solid oklch(0.52 0.22 295 / 0.3)",
                      }}
                    >
                      Lvl {Number(player.level)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </section>

      {/* Global Achievements */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-black uppercase tracking-wider mb-2">
            Global Achievements
          </h2>
          <p className="text-muted-foreground mb-8">Recent Milestones</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                data-ocid={`dashboard.milestone.item.${i + 1}`}
                className="flex items-center gap-4 p-4 rounded-xl border border-border"
                style={{ background: "oklch(0.12 0.01 240)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: `oklch(from ${m.color} l c h / 0.15)`,
                    color: m.color,
                  }}
                >
                  <div style={{ color: m.color }}>{m.icon}</div>
                </div>
                <span className="font-semibold text-sm">{m.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}

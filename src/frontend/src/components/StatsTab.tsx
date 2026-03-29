import { Progress } from "@/components/ui/progress";
import { Clock, Swords, Target, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetAchievements, useGetMatches } from "../hooks/useQueries";

const SAMPLE_MATCHES = [
  {
    opponent: "NeonPhantom",
    result: "Win",
    kills: 18,
    deaths: 4,
    timePlayed: 32,
  },
  {
    opponent: "VortexSlayer",
    result: "Win",
    kills: 22,
    deaths: 6,
    timePlayed: 28,
  },
  {
    opponent: "CyberHawk",
    result: "Loss",
    kills: 7,
    deaths: 12,
    timePlayed: 41,
  },
  {
    opponent: "ShadowBolt",
    result: "Win",
    kills: 31,
    deaths: 8,
    timePlayed: 55,
  },
  {
    opponent: "IronFist99",
    result: "Win",
    kills: 14,
    deaths: 3,
    timePlayed: 19,
  },
  {
    opponent: "GhostRider",
    result: "Loss",
    kills: 5,
    deaths: 15,
    timePlayed: 37,
  },
];

const SAMPLE_ACHIEVEMENTS = [
  {
    name: "Elite Sniper",
    description: "1000 headshot kills",
    unlockDate: BigInt(1706745600000),
  },
  {
    name: "Speed Demon",
    description: "Complete a run under 2 minutes",
    unlockDate: BigInt(1706659200000),
  },
  {
    name: "Legend Status",
    description: "Reached Platinum rank",
    unlockDate: BigInt(1706572800000),
  },
  {
    name: "Sharpshooter",
    description: "Maintained 95% accuracy",
    unlockDate: BigInt(1706486400000),
  },
  {
    name: "Iron Will",
    description: "Won 5 matches in a row",
    unlockDate: BigInt(1706400000000),
  },
];

const BADGE_ICONS: Record<string, string> = {
  "Elite Sniper": "🎯",
  "Speed Demon": "⚡",
  "Legend Status": "🌟",
  Sharpshooter: "🏹",
  "Iron Will": "🔥",
};

export default function StatsTab() {
  const { identity } = useInternetIdentity();
  const principal = identity?.getPrincipal();
  const { data: backendMatches = [] } = useGetMatches(principal);
  const { data: backendAchievements = [] } = useGetAchievements(principal);

  const matches =
    backendMatches.length > 0
      ? backendMatches.map((m: any) => ({
          opponent: m.opponent,
          result: m.result,
          kills: Number(m.kills),
          deaths: Number(m.deaths),
          timePlayed: Number(m.timePlayed),
        }))
      : SAMPLE_MATCHES;

  const achievements =
    backendAchievements.length > 0 ? backendAchievements : SAMPLE_ACHIEVEMENTS;

  const wins = matches.filter((m) => m.result === "Win").length;
  const totalKills = matches.reduce((s, m) => s + m.kills, 0);
  const totalDeaths = matches.reduce((s, m) => s + m.deaths, 0);
  const kd = totalDeaths > 0 ? (totalKills / totalDeaths).toFixed(2) : "∞";
  const winRate =
    matches.length > 0 ? Math.round((wins / matches.length) * 100) : 0;
  const totalHours = matches.reduce((s, m) => s + m.timePlayed, 0);

  const statCards = [
    {
      icon: <Swords className="w-6 h-6" />,
      label: "K/D Ratio",
      value: kd,
      sub: `${totalKills}K / ${totalDeaths}D`,
      color: "oklch(0.85 0.14 195)",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      label: "Time Played",
      value: `${totalHours}m`,
      sub: "total minutes",
      color: "oklch(0.52 0.22 295)",
    },
    {
      icon: <Target className="w-6 h-6" />,
      label: "Win Rate",
      value: `${winRate}%`,
      sub: `${wins} of ${matches.length} matches`,
      color: "oklch(0.65 0.18 130)",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      label: "Matches",
      value: String(matches.length),
      sub: "total played",
      color: "oklch(0.85 0.18 80)",
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 space-y-12">
      <div>
        <h1 className="text-4xl font-black uppercase tracking-wider">
          Personal Stats
        </h1>
        <p className="text-muted-foreground mt-1">Your performance overview</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            data-ocid={`stats.stat.item.${i + 1}`}
            className="gradient-border rounded-xl p-6 space-y-3"
            style={{ background: "oklch(0.12 0.01 240)" }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                background: `oklch(from ${s.color} l c h / 0.15)`,
                color: s.color,
              }}
            >
              <div style={{ color: s.color }}>{s.icon}</div>
            </div>
            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">
                {s.label}
              </p>
              <p
                className="text-4xl font-black mt-1"
                style={{ color: s.color }}
              >
                {s.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{s.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-black uppercase tracking-wider mb-6">
          Recent Matches
        </h2>
        <div
          className="gradient-border rounded-2xl overflow-hidden"
          style={{ background: "oklch(0.12 0.01 240)" }}
          data-ocid="stats.matches.table"
        >
          <table className="w-full">
            <thead>
              <tr style={{ background: "oklch(0.10 0.008 240)" }}>
                {["Opponent", "Result", "K/D", "Time"].map((h) => (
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
              {matches.map((m, i) => (
                <tr
                  key={`${m.opponent}-${i}`}
                  data-ocid={`stats.matches.item.${i + 1}`}
                  className="border-t border-border hover:bg-muted/10 transition-colors"
                >
                  <td className="px-6 py-4 font-medium">{m.opponent}</td>
                  <td className="px-6 py-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{
                        background:
                          m.result === "Win"
                            ? "oklch(0.65 0.18 130 / 0.15)"
                            : "oklch(0.62 0.22 27 / 0.15)",
                        color:
                          m.result === "Win"
                            ? "oklch(0.65 0.18 130)"
                            : "oklch(0.72 0.22 27)",
                      }}
                    >
                      {m.result}
                    </span>
                  </td>
                  <td
                    className="px-6 py-4 font-mono"
                    style={{ color: "oklch(0.85 0.14 195)" }}
                  >
                    {m.kills}/{m.deaths}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">
                    {m.timePlayed}m
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-black uppercase tracking-wider mb-6">
          Achievements
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((a: any, i: number) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              data-ocid={`stats.achievements.item.${i + 1}`}
              className="gradient-border rounded-xl p-5 flex items-start gap-4"
              style={{ background: "oklch(0.12 0.01 240)" }}
            >
              <div
                className="text-3xl w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "oklch(0.85 0.18 80 / 0.1)" }}
              >
                {BADGE_ICONS[a.name] || "🏆"}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm">{a.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {a.description}
                </p>
                <div className="mt-2">
                  <Progress
                    value={100}
                    className="h-1"
                    style={{ background: "oklch(0.22 0.015 240)" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useGetLeaderboard } from "../hooks/useQueries";

const SAMPLE_PLAYERS = [
  { username: "NeonPhantom", level: BigInt(87), score: 48000 },
  { username: "VortexSlayer", level: BigInt(74), score: 43800 },
  { username: "CyberHawk", level: BigInt(71), score: 39600 },
  { username: "ShadowBolt", level: BigInt(65), score: 35400 },
  { username: "IronFist99", level: BigInt(58), score: 31200 },
  { username: "GhostRider", level: BigInt(52), score: 27000 },
  { username: "ArcaneWolf", level: BigInt(49), score: 22800 },
  { username: "StarlightX", level: BigInt(44), score: 18600 },
  { username: "DarkPulse", level: BigInt(38), score: 14400 },
  { username: "BlazeFury", level: BigInt(31), score: 10200 },
];

const GAMES = [
  "Apex Legends",
  "Cyberpunk 2077",
  "Elden Ring",
  "Valorant",
  "CoD Warzone",
  "Halo Infinite",
  "Fortnite",
  "Destiny 2",
  "Overwatch 2",
  "CS2",
];

const RANK_STYLES = [
  { bg: "oklch(0.85 0.18 80)", text: "oklch(0.12 0.01 240)" },
  { bg: "oklch(0.72 0.03 240)", text: "oklch(0.12 0.01 240)" },
  { bg: "oklch(0.62 0.1 50)", text: "oklch(0.12 0.01 240)" },
];

export default function LeaderboardTab() {
  const { data: backendPlayers, isLoading } = useGetLeaderboard();
  const [search, setSearch] = useState("");

  const raw: Array<{ username: string; level: bigint; score: number }> =
    backendPlayers && backendPlayers.length > 0
      ? backendPlayers.map((p: any, i: number) => ({
          ...p,
          score: 48000 - i * 3800,
        }))
      : SAMPLE_PLAYERS;

  const players = raw.filter((p) =>
    p.username.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-wider">
            Leaderboards
          </h1>
          <p className="text-muted-foreground mt-1">
            Top players ranked by score
          </p>
        </div>
        <Trophy
          className="w-12 h-12 opacity-20"
          style={{ color: "oklch(0.85 0.18 80)" }}
        />
      </div>

      {players.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-10 max-w-lg mx-auto">
          {([players[1], players[0], players[2]] as typeof players).map(
            (p, idx) => {
              const realRank = idx === 1 ? 1 : idx === 0 ? 2 : 3;
              const heights = ["h-24", "h-32", "h-20"];
              return (
                <motion.div
                  key={p.username}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  data-ocid={`leaderboard.podium.item.${realRank}`}
                  className={`flex flex-col items-center gap-2 ${idx === 1 ? "mt-0" : "mt-8"}`}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-black"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.85 0.14 195), oklch(0.52 0.22 295))",
                      boxShadow:
                        realRank === 1
                          ? "0 0 25px oklch(0.85 0.18 80 / 0.6)"
                          : "none",
                    }}
                  >
                    {p.username.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="text-xs font-bold truncate max-w-[80px] text-center">
                    {p.username}
                  </span>
                  <div
                    className={`w-full ${heights[idx]} rounded-t-lg flex items-end justify-center pb-2`}
                    style={{
                      background:
                        realRank === 1
                          ? "linear-gradient(to top, oklch(0.85 0.18 80 / 0.4), oklch(0.85 0.18 80 / 0.1))"
                          : "linear-gradient(to top, oklch(0.22 0.015 240), oklch(0.16 0.01 240))",
                      border: `1px solid ${realRank === 1 ? "oklch(0.85 0.18 80 / 0.5)" : "oklch(0.22 0.015 240)"}`,
                    }}
                  >
                    <span
                      className="text-2xl font-black"
                      style={{
                        color:
                          RANK_STYLES[realRank - 1]?.bg ||
                          "oklch(0.72 0.015 240)",
                      }}
                    >
                      {realRank}
                    </span>
                  </div>
                </motion.div>
              );
            },
          )}
        </div>
      )}

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          data-ocid="leaderboard.search.search_input"
          placeholder="Search players..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
          style={{
            background: "oklch(0.12 0.01 240)",
            border: "1px solid oklch(0.22 0.015 240)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="gradient-border rounded-2xl overflow-hidden"
        style={{ background: "oklch(0.12 0.01 240)" }}
        data-ocid="leaderboard.table"
      >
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
            {isLoading ? (
              Array.from({ length: 5 }, (_, i) => i + 1).map((skelIdx) => (
                <tr key={skelIdx} className="border-t border-border">
                  <td className="px-6 py-4" colSpan={5}>
                    <Skeleton
                      className="h-8 w-full"
                      style={{ background: "oklch(0.16 0.01 240)" }}
                    />
                  </td>
                </tr>
              ))
            ) : players.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-16 text-center"
                  data-ocid="leaderboard.table.empty_state"
                >
                  <p className="text-muted-foreground">No players found</p>
                </td>
              </tr>
            ) : (
              players.map((player, i) => (
                <tr
                  key={player.username}
                  data-ocid={`leaderboard.table.item.${i + 1}`}
                  className="border-t border-border hover:bg-muted/10 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center text-xs font-black"
                      style={{
                        background:
                          i < 3 ? RANK_STYLES[i].bg : "oklch(0.18 0.012 240)",
                        color:
                          i < 3 ? RANK_STYLES[i].text : "oklch(0.72 0.015 240)",
                      }}
                    >
                      {i + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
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
                    {GAMES[i % GAMES.length]}
                  </td>
                  <td
                    className="px-6 py-4 font-bold font-mono"
                    style={{ color: "oklch(0.85 0.14 195)" }}
                  >
                    {player.score.toLocaleString()}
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
              ))
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

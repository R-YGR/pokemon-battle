import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Gamepad2, Plus, Search, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useAddGame, useGetGames } from "../hooks/useQueries";

const SAMPLE_GAMES = [
  {
    title: "Cyberpunk 2077",
    genre: "RPG",
    platform: "PC",
    status: "Playing",
    cover: "🎮",
  },
  {
    title: "Elden Ring",
    genre: "Action RPG",
    platform: "PS5",
    status: "Completed",
    cover: "⚔️",
  },
  {
    title: "Apex Legends",
    genre: "Battle Royale",
    platform: "PC",
    status: "Playing",
    cover: "🔫",
  },
  {
    title: "Starfield",
    genre: "RPG",
    platform: "Xbox",
    status: "Backlog",
    cover: "🚀",
  },
  {
    title: "God of War",
    genre: "Action",
    platform: "PS5",
    status: "Completed",
    cover: "🪓",
  },
  {
    title: "Halo Infinite",
    genre: "FPS",
    platform: "Xbox",
    status: "Playing",
    cover: "🎯",
  },
  {
    title: "The Witcher 3",
    genre: "RPG",
    platform: "PC",
    status: "Completed",
    cover: "🗡️",
  },
  {
    title: "Hollow Knight",
    genre: "Indie",
    platform: "Switch",
    status: "Backlog",
    cover: "🦋",
  },
];

const STATUS_FILTERS = ["All", "Playing", "Completed", "Backlog"];

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  Playing: { bg: "oklch(0.85 0.14 195 / 0.15)", text: "oklch(0.85 0.14 195)" },
  Completed: {
    bg: "oklch(0.65 0.18 130 / 0.15)",
    text: "oklch(0.65 0.18 130)",
  },
  Backlog: { bg: "oklch(0.52 0.22 295 / 0.15)", text: "oklch(0.52 0.22 295)" },
};

export default function LibraryTab() {
  const { identity } = useInternetIdentity();
  const principal = identity?.getPrincipal();
  const { data: backendGames = [] } = useGetGames(principal);
  const { mutateAsync: addGame, isPending } = useAddGame();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    genre: "",
    platform: "",
    status: "Playing",
  });

  const allGames =
    backendGames.length > 0
      ? backendGames.map((g: any) => ({ ...g, cover: "🎮" }))
      : SAMPLE_GAMES;

  const filtered = allGames.filter((g) => {
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || g.status === filter;
    return matchSearch && matchFilter;
  });

  async function handleAdd() {
    if (!form.title || !form.genre || !form.platform) {
      toast.error("Please fill all fields");
      return;
    }
    try {
      await addGame(form);
      toast.success(`${form.title} added to library!`);
      setForm({ title: "", genre: "", platform: "", status: "Playing" });
      setOpen(false);
    } catch {
      toast.error("Failed to add game");
    }
  }

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-wider">
            Game Library
          </h1>
          <p className="text-muted-foreground mt-1">
            {allGames.length} games in your collection
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              data-ocid="library.add.open_modal_button"
              className="font-bold"
              style={{
                background: "oklch(0.85 0.14 195)",
                color: "oklch(0.08 0.008 240)",
                boxShadow: "0 0 20px oklch(0.85 0.14 195 / 0.3)",
              }}
            >
              <Plus className="w-4 h-4 mr-2" /> Add Game
            </Button>
          </DialogTrigger>
          <DialogContent
            data-ocid="library.add.dialog"
            style={{
              background: "oklch(0.12 0.01 240)",
              border: "1px solid oklch(0.22 0.015 240)",
            }}
          >
            <DialogHeader>
              <DialogTitle className="text-xl font-black uppercase tracking-wider">
                Add New Game
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Game Title</Label>
                <Input
                  data-ocid="library.title.input"
                  placeholder="e.g. Cyberpunk 2077"
                  value={form.title}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  style={{
                    background: "oklch(0.15 0.012 240)",
                    border: "1px solid oklch(0.22 0.015 240)",
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label>Genre</Label>
                <Input
                  data-ocid="library.genre.input"
                  placeholder="e.g. RPG, FPS, Action..."
                  value={form.genre}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, genre: e.target.value }))
                  }
                  style={{
                    background: "oklch(0.15 0.012 240)",
                    border: "1px solid oklch(0.22 0.015 240)",
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label>Platform</Label>
                <Input
                  data-ocid="library.platform.input"
                  placeholder="e.g. PC, PS5, Xbox..."
                  value={form.platform}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, platform: e.target.value }))
                  }
                  style={{
                    background: "oklch(0.15 0.012 240)",
                    border: "1px solid oklch(0.22 0.015 240)",
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => setForm((f) => ({ ...f, status: v }))}
                >
                  <SelectTrigger
                    data-ocid="library.status.select"
                    style={{
                      background: "oklch(0.15 0.012 240)",
                      border: "1px solid oklch(0.22 0.015 240)",
                    }}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    style={{
                      background: "oklch(0.14 0.012 240)",
                      border: "1px solid oklch(0.22 0.015 240)",
                    }}
                  >
                    <SelectItem value="Playing">Playing</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Backlog">Backlog</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-3 pt-2">
                <Button
                  data-ocid="library.add.submit_button"
                  onClick={handleAdd}
                  disabled={isPending}
                  className="flex-1 font-bold"
                  style={{
                    background: "oklch(0.85 0.14 195)",
                    color: "oklch(0.08 0.008 240)",
                  }}
                >
                  {isPending ? "Adding..." : "Add to Library"}
                </Button>
                <Button
                  data-ocid="library.add.cancel_button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  style={{ border: "1px solid oklch(0.22 0.015 240)" }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-ocid="library.search.search_input"
            placeholder="Search your library..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            style={{
              background: "oklch(0.12 0.01 240)",
              border: "1px solid oklch(0.22 0.015 240)",
            }}
          />
          {search && (
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              onClick={() => setSearch("")}
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              type="button"
              key={f}
              data-ocid="library.filter.tab"
              onClick={() => setFilter(f)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background:
                  filter === f
                    ? "oklch(0.85 0.14 195)"
                    : "oklch(0.12 0.01 240)",
                color:
                  filter === f
                    ? "oklch(0.08 0.008 240)"
                    : "oklch(0.72 0.015 240)",
                border:
                  filter === f ? "none" : "1px solid oklch(0.22 0.015 240)",
                boxShadow:
                  filter === f ? "0 0 15px oklch(0.85 0.14 195 / 0.3)" : "none",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          data-ocid="library.games.empty_state"
          className="text-center py-24"
        >
          <Gamepad2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-30" />
          <p className="text-muted-foreground">No games found</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((game, i) => (
            <motion.div
              key={game.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              data-ocid={`library.games.item.${i + 1}`}
              className="gradient-border rounded-xl p-5 space-y-3 hover:scale-[1.02] transition-transform cursor-pointer"
              style={{ background: "oklch(0.12 0.01 240)" }}
            >
              <div className="text-4xl text-center py-2">
                {(game as any).cover || "🎮"}
              </div>
              <div>
                <h3 className="font-bold text-sm line-clamp-1">{game.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {game.genre} · {game.platform}
                </p>
              </div>
              <span
                className="inline-block text-xs px-2 py-0.5 rounded-full"
                style={{
                  background:
                    STATUS_COLORS[game.status]?.bg || "oklch(0.22 0.015 240)",
                  color:
                    STATUS_COLORS[game.status]?.text || "oklch(0.72 0.015 240)",
                }}
              >
                {game.status}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

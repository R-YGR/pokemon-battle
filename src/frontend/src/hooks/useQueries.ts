import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Achievement, Game, Match } from "../backend.d";
import { useActor } from "./useActor";

export function useGetProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const principal = (actor as any)._agent?.getPrincipal
          ? await (actor as any)._agent.getPrincipal()
          : null;
        if (!principal) return null;
        return await actor.getProfile(principal);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      username,
      level,
    }: { username: string; level: bigint }) => {
      if (!actor) throw new Error("No actor");
      return actor.createProfile(username, level);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}

export function useGetLeaderboard() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderboard();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetGames(principal: any) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["games", principal?.toString()],
    queryFn: async () => {
      if (!actor || !principal) return [];
      return actor.getGames(principal);
    },
    enabled: !!actor && !isFetching && !!principal,
  });
}

export function useAddGame() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (game: Game) => {
      if (!actor) throw new Error("No actor");
      return actor.addGame(game);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["games"] }),
  });
}

export function useGetMatches(principal: any) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["matches", principal?.toString()],
    queryFn: async () => {
      if (!actor || !principal) return [];
      return actor.getMatches(principal);
    },
    enabled: !!actor && !isFetching && !!principal,
  });
}

export function useAddMatch() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      opponent,
      result,
      kills,
      deaths,
      timePlayed,
    }: {
      opponent: string;
      result: string;
      kills: bigint;
      deaths: bigint;
      timePlayed: bigint;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.addMatch(opponent, result, kills, deaths, timePlayed);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["matches"] }),
  });
}

export function useGetAchievements(principal: any) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["achievements", principal?.toString()],
    queryFn: async () => {
      if (!actor || !principal) return [];
      return actor.getAchievements(principal);
    },
    enabled: !!actor && !isFetching && !!principal,
  });
}

export function useAddAchievement() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      description,
    }: { name: string; description: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.addAchievement(name, description);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["achievements"] }),
  });
}

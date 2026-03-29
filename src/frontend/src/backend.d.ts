import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Game {
    status: string;
    title: string;
    platform: string;
    genre: string;
}
export interface Profile {
    username: string;
    profileId: Principal;
    level: bigint;
}
export interface Match {
    result: string;
    deaths: bigint;
    timestamp: bigint;
    timePlayed: bigint;
    kills: bigint;
    opponent: string;
}
export interface Achievement {
    unlockDate: bigint;
    name: string;
    description: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAchievement(name: string, description: string): Promise<void>;
    addGame(game: Game): Promise<void>;
    addMatch(opponent: string, result: string, kills: bigint, deaths: bigint, timePlayed: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProfile(username: string, level: bigint): Promise<void>;
    getAchievements(id: Principal): Promise<Array<Achievement>>;
    getAllProfiles(): Promise<Array<Profile>>;
    getCallerUserRole(): Promise<UserRole>;
    getGames(userId: Principal): Promise<Array<Game>>;
    getLeaderboard(): Promise<Array<Profile>>;
    getMatches(id: Principal): Promise<Array<Match>>;
    getProfile(id: Principal): Promise<Profile>;
    isCallerAdmin(): Promise<boolean>;
}

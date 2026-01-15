/**
 * Core Domain Types
 */

export type SportType = "baseball" | "soccer" | "basketball" | "football" | "hockey";

export type League = {
  id: string;
  name: string;
  shortName: string;
  sport: SportType;
  country: string;
};

export type Team = {
  id: string;
  leagueId: string;
  name: string;
  shortName: string;
  color?: string;
  logoUrl?: string;
};

export type GameStatus = "scheduled" | "live" | "finished" | "canceled" | "postponed";

export type Game = {
  id: string;
  leagueId: string;
  homeTeam: Team;
  awayTeam: Team;
  startTimeUTC: string;
  status: GameStatus;
  statusText?: string; // "9回表", "後半35分", etc.
  venue: string;
  score?: {
    home: number;
    away: number;
  };
  lastUpdatedUTC: string;
};

export type TeamEvent = {
  id: string;
  teamId: string;
  title: string;
  description?: string;
  startTimeUTC?: string;
  location?: string;
  url?: string;
  type: "fan" | "goods" | "media" | "practice" | "other";
  imageUrl?: string;
};

export type Highlight = {
  id: string;
  gameId: string;
  title: string;
  thumbnailUrl?: string;
  url: string;
  duration?: number;
  provider: "youtube" | "official" | "other";
};

export type GameStats = {
  gameId: string;
  stats: Record<string, number | string>;
};

export type Standing = {
  rank: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
};

export type RecentResult = {
  gameId: string;
  result: "win" | "draw" | "loss";
  score: string;
};

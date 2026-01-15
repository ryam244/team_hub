export type Team = {
  id: string;
  leagueId: string;
  name: string;
  shortName: string;
};

export type GameStatus = "scheduled" | "live" | "finished" | "canceled";

export type Game = {
  id: string;
  teamId: string;
  startTimeUTC: string;
  opponentName: string;
  isHome: boolean;
  status: GameStatus;
  score?: { team: number; opponent: number };
  lastUpdatedUTC: string;
};

export type TeamEvent = {
  id: string;
  teamId: string;
  title: string;
  startTimeUTC?: string;
  location?: string;
  url?: string;
  type?: "fan" | "goods" | "media" | "practice" | "other";
};

export type Highlight = {
  gameId: string;
  title: string;
  url: string;
  provider?: "youtube" | "official" | "other";
};

export type GameStats = {
  gameId: string;
  teamStats?: Record<string, number | string>;
};

export const TEAMS: Team[] = [
  { id: "team_001", leagueId: "NBA", name: "Tokyo Samurais", shortName: "SAM" },
  { id: "team_002", leagueId: "EPL", name: "Aoyama Strikers", shortName: "AOS" },
  { id: "team_003", leagueId: "MLB", name: "Shibuya Sharks", shortName: "SBS" },
];

function nowISO() {
  return new Date().toISOString();
}

function daysFromNow(d: number) {
  const dt = new Date();
  dt.setDate(dt.getDate() + d);
  return dt.toISOString();
}

export const GAMES: Game[] = Array.from({ length: 40 }).map((_, i) => {
  const teamId = i % 3 === 0 ? "team_001" : i % 3 === 1 ? "team_002" : "team_003";
  const status: GameStatus = i < 5 ? "scheduled" : i === 5 ? "live" : "finished";

  return {
    id: `game_${String(i + 1).padStart(3, "0")}`,
    teamId,
    startTimeUTC: daysFromNow(-i),
    opponentName: `Opponent ${i + 1}`,
    isHome: i % 2 === 0,
    status,
    score:
      status === "finished"
        ? { team: Math.floor(Math.random() * 5), opponent: Math.floor(Math.random() * 5) }
        : status === "live"
        ? { team: 1, opponent: 2 }
        : undefined,
    lastUpdatedUTC: nowISO(),
  };
});

export const EVENTS: TeamEvent[] = [
  {
    id: "ev_001",
    teamId: "team_001",
    title: "ファンミーティング",
    startTimeUTC: daysFromNow(0),
    location: "Tokyo Dome",
    type: "fan",
    url: "https://example.com/event/fanmeeting",
  },
  {
    id: "ev_002",
    teamId: "team_002",
    title: "新グッズ発売",
    startTimeUTC: daysFromNow(0),
    type: "goods",
    url: "https://example.com/event/goods",
  },
];

export const HIGHLIGHTS: Highlight[] = [
  {
    gameId: "game_006",
    title: "Highlights (Sample)",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    provider: "youtube",
  },
];

export const STATS: GameStats[] = [
  {
    gameId: "game_006",
    teamStats: {
      Shots: 12,
      "Possession%": 58,
      Fouls: 9,
    },
  },
];

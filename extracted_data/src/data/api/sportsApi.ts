import { EVENTS, GAMES, HIGHLIGHTS, STATS, Game, TeamEvent, Highlight, GameStats } from "./mockData";

export type HomeSummary = {
  todayGame: Game | null;
  todayEvents: TeamEvent[];
  recentGames: Game[];
};

function isSameLocalDate(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export async function getHomeSummary(teamId: string): Promise<HomeSummary> {
  await new Promise((r) => setTimeout(r, 250));

  const now = new Date();
  const teamGames = GAMES.filter((g) => g.teamId === teamId);

  const todayGame = teamGames.find((g) => g.status === "scheduled") ?? null;

  const todayEvents = EVENTS.filter((e) => e.teamId === teamId).filter((e) => {
    if (!e.startTimeUTC) return false;
    return isSameLocalDate(new Date(e.startTimeUTC), now);
  });

  const recentGames = teamGames.slice(0, 3);

  return { todayGame, todayEvents, recentGames };
}

export async function getGames(
  teamId: string,
  opts: { limit: number; cursor: string | null }
): Promise<Game[]> {
  await new Promise((r) => setTimeout(r, 250));
  return GAMES.filter((g) => g.teamId === teamId).slice(0, opts.limit);
}

export async function getGameDetail(gameId: string): Promise<{
  game: Game;
  stats: GameStats;
  highlights: Highlight[];
}> {
  await new Promise((r) => setTimeout(r, 250));

  const game = GAMES.find((g) => g.id === gameId);
  if (!game) throw new Error("Game not found");

  const stats = STATS.find((s) => s.gameId === gameId) ?? { gameId, teamStats: {} };
  const highlights = HIGHLIGHTS.filter((h) => h.gameId === gameId);

  return { game, stats, highlights };
}

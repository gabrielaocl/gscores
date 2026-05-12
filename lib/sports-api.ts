import { mockGames } from './mock-games';
import type { Game } from './types';
import { getLiveGameById, getLiveGamesByDate, liveSportsDataSource } from './live-sports-api';

const DEMO_MODE = process.env.DEMO_MODE === 'true';

export const dataSource = DEMO_MODE ? 'Demo mock data' : liveSportsDataSource;

export async function getGames(): Promise<Game[]> {
  if (DEMO_MODE) {
    return mockGames;
  }

  return getLiveGamesByDate(new Date().toISOString().slice(0, 10));
}

export async function getGameById(id: string, date?: string): Promise<Game | undefined> {
  if (DEMO_MODE) {
    return mockGames.find((game) => game.id === id);
  }

  return getLiveGameById(id, date);
}

export async function getGamesByDate(date: string): Promise<Game[]> {
  if (DEMO_MODE) {
    return mockGames.filter((game) => game.startTime.startsWith(date));
  }

  return getLiveGamesByDate(date);
}

// Future API hooks:
// - live score feeds (ESPN API, SportRadar)
// - schedule endpoints (TheSportsDB, RapidAPI)
// - broadcast listings and regional availability
// - league metadata and team logos

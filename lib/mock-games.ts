import type { Game } from './types';

export const mockGames: Game[] = [
  {
    id: 'nba-001',
    sport: 'NBA',
    league: 'NBA',
    homeTeam: 'Lakers',
    awayTeam: 'Warriors',
    homeScore: 98,
    awayScore: 102,
    status: 'Live',
    startTime: '2026-05-12T22:30:00Z',
    venue: 'Crypto.com Arena',
    broadcastOptions: [
      { region: 'USA', network: 'ESPN', type: 'TV' },
      { region: 'Global', network: 'NBA League Pass', type: 'App' }
    ]
  },
  {
    id: 'nhl-001',
    sport: 'NHL',
    league: 'NHL',
    homeTeam: 'Maple Leafs',
    awayTeam: 'Canadiens',
    status: 'Scheduled',
    startTime: '2026-05-13T01:00:00Z',
    venue: 'Scotiabank Arena',
    broadcastOptions: [
      { region: 'Canada', network: 'Sportsnet', type: 'TV' },
      { region: 'USA', network: 'NHL Network', type: 'TV' }
    ]
  },
  {
    id: 'nfl-001',
    sport: 'NFL',
    league: 'NFL',
    homeTeam: 'Chiefs',
    awayTeam: 'Bills',
    status: 'Scheduled',
    startTime: '2026-05-14T00:20:00Z',
    venue: 'Arrowhead Stadium',
    broadcastOptions: [
      { region: 'USA', network: 'CBS', type: 'TV' },
      { region: 'Global', network: 'NFL Game Pass', type: 'App' }
    ]
  },
  {
    id: 'cfb-001',
    sport: 'College Football',
    league: 'NCAA',
    homeTeam: 'Ohio State',
    awayTeam: 'Michigan',
    status: 'Scheduled',
    startTime: '2026-05-13T22:00:00Z',
    venue: 'The Horseshoe',
    broadcastOptions: [
      { region: 'USA', network: 'ABC', type: 'TV' },
      { region: 'Global', network: 'ESPN+', type: 'App' }
    ]
  },
  {
    id: 'cbb-001',
    sport: 'College Basketball',
    league: 'NCAA',
    homeTeam: 'Duke',
    awayTeam: 'Kentucky',
    homeScore: 75,
    awayScore: 79,
    status: 'Live',
    startTime: '2026-05-12T21:00:00Z',
    venue: 'Madison Square Garden',
    broadcastOptions: [
      { region: 'USA', network: 'TNT', type: 'TV' },
      { region: 'Global', network: 'ESPN+', type: 'App' }
    ]
  },
  {
    id: 'mlb-001',
    sport: 'MLB',
    league: 'MLB',
    homeTeam: 'Yankees',
    awayTeam: 'Red Sox',
    homeScore: 5,
    awayScore: 3,
    status: 'Final',
    startTime: '2026-05-12T18:10:00Z',
    venue: 'Yankee Stadium',
    broadcastOptions: [
      { region: 'USA', network: 'MLB Network', type: 'TV' },
      { region: 'Canada', network: 'Sportsnet', type: 'TV' }
    ]
  },
  {
    id: 'soccer-001',
    sport: 'Soccer',
    league: 'Premier League',
    homeTeam: 'Liverpool',
    awayTeam: 'Man City',
    homeScore: 1,
    awayScore: 1,
    status: 'Live',
    startTime: '2026-05-12T19:45:00Z',
    venue: 'Anfield',
    broadcastOptions: [
      { region: 'UK', network: 'Sky Sports', type: 'TV' },
      { region: 'USA', network: 'Peacock', type: 'App' }
    ]
  },
  {
    id: 'ufc-001',
    sport: 'UFC / MMA',
    league: 'UFC',
    fighterOne: 'Usman',
    fighterTwo: 'Poirier',
    status: 'Scheduled',
    startTime: '2026-05-15T02:00:00Z',
    venue: 'T-Mobile Arena',
    broadcastOptions: [
      { region: 'USA', network: 'ESPN+', type: 'App' },
      { region: 'Global', network: 'UFC Fight Pass', type: 'App' }
    ]
  },
  {
    id: 'soccer-002',
    sport: 'Soccer',
    league: 'MLS',
    homeTeam: 'LAFC',
    awayTeam: 'NYCFC',
    status: 'Scheduled',
    startTime: '2026-05-13T01:30:00Z',
    venue: 'Banc of California Stadium',
    broadcastOptions: [
      { region: 'USA', network: 'FOX', type: 'TV' },
      { region: 'Global', network: 'Apple TV+', type: 'App' }
    ]
  }
];

export type BroadcastOption = {
  region: string;
  network: string;
  type: 'TV' | 'App' | 'Both';
};

export type Game = {
  id: string;
  sport: string;
  league: string;
  homeTeam?: string;
  awayTeam?: string;
  fighterOne?: string;
  fighterTwo?: string;
  homeScore?: number;
  awayScore?: number;
  status: 'Scheduled' | 'Live' | 'Final';
  startTime: string;
  venue?: string;
  homeLogo?: string;
  awayLogo?: string;
  broadcastOptions: BroadcastOption[];
  dataSource?: string;
};

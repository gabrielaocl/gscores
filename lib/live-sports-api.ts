import type { BroadcastOption, Game } from './types';

const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2/sports';
const DATA_SOURCE = 'ESPN public API';
const leaguePaths: Record<string, string> = {
  NBA: 'basketball/nba',
  NHL: 'hockey/nhl',
  NFL: 'football/nfl',
  MLB: 'baseball/mlb',
  Soccer: 'soccer/eng.1'
};

function formatDate(date: string) {
  return date.replace(/-/g, '');
}

function parseStatus(status: any): Game['status'] {
  const state = status?.type?.state?.toString().toLowerCase();
  const name = status?.type?.name?.toString().toLowerCase();

  if (state === 'in' || name.includes('inprogress') || name.includes('live')) {
    return 'Live';
  }

  if (state === 'post' || name.includes('final') || name.includes('completed')) {
    return 'Final';
  }

  return 'Scheduled';
}

function parseBroadcasts(broadcasts: any[]): BroadcastOption[] {
  if (!Array.isArray(broadcasts) || broadcasts.length === 0) {
    return [{ region: 'USA', network: 'Broadcast info unavailable', type: 'TV' }];
  }

  const options: BroadcastOption[] = [];

  for (const broadcast of broadcasts) {
    let region = 'USA'; // Default to USA as per user request

    if (broadcast.market?.type === 'national' || broadcast.market?.name === 'national') {
      region = 'USA';
    } else if (broadcast.market?.type || broadcast.market?.name) {
      region = broadcast.market.type || broadcast.market.name;
    }

    // Only include USA
    if (region !== 'USA') continue;

    let network = '';

    if (Array.isArray(broadcast.names) && broadcast.names.length > 0) {
      const first = broadcast.names[0];
      if (typeof first === 'string') {
        network = first;
      } else if (first.short) {
        network = first.short;
      } else if (first.long) {
        network = first.long;
      }
    } else if (broadcast.names?.short) {
      network = broadcast.names.short;
    } else if (broadcast.names?.long) {
      network = broadcast.names.long;
    } else if (broadcast.name) {
      network = broadcast.name;
    } else if (broadcast.media?.shortName) {
      network = broadcast.media.shortName;
    } else if (broadcast.media?.name) {
      network = broadcast.media.name;
    }

    if (!network) continue;

    let type: BroadcastOption['type'] = 'TV';
    const typeString = broadcast.type?.name?.toString().toLowerCase();
    if (typeString?.includes('app')) type = 'App';
    if (typeString?.includes('both')) type = 'Both';

    options.push({ region, network, type });
  }

  // Remove duplicates based on network
  const unique = options.filter((item, index, self) => self.findIndex(o => o.network === item.network) === index);

  if (unique.length === 0) {
    return [{ region: 'USA', network: 'Broadcast info unavailable', type: 'TV' }];
  }

  return unique;
}

function parseCompetitor(competitor: any) {
  return {
    name: competitor.team?.displayName || competitor.team?.name || competitor.displayName || '',
    logo: competitor.team?.logo || undefined,
    score: Number.isFinite(Number(competitor.score)) ? Number(competitor.score) : undefined
  };
}

function parseEvent(event: any, sport: string): Game {
  const competition = event.competitions?.[0] ?? {};
  const competitors = Array.isArray(competition.competitors) ? competition.competitors : [];
  const home = parseCompetitor(competitors.find((item: any) => item.homeAway === 'home') ?? {});
  const away = parseCompetitor(competitors.find((item: any) => item.homeAway === 'away') ?? {});

  // Collect broadcasts from multiple sources
  const broadcasts = [
    ...(competition.broadcasts || []),
    ...(competition.geoBroadcasts || []),
    ...(event.broadcasts || [])
  ];

  return {
    id: event.id || `${sport}-${event.date || Math.random()}`,
    sport,
    league: event.league?.name || competition.name || sport,
    homeTeam: home.name,
    awayTeam: away.name,
    homeLogo: home.logo,
    awayLogo: away.logo,
    homeScore: home.score,
    awayScore: away.score,
    status: parseStatus(event.status),
    startTime: event.date,
    venue: competition.venue?.fullName || competition.venue?.address?.city || event.id || 'Unknown venue',
    broadcastOptions: parseBroadcasts(broadcasts),
    dataSource: DATA_SOURCE
  };
}

export async function getLiveGamesByDate(date: string): Promise<Game[]> {
  const formattedDate = formatDate(date);
  const fetches = Object.entries(leaguePaths).map(async ([sport, path]) => {
    const url = `${ESPN_BASE}/${path}/scoreboard?dates=${formattedDate}`;
    const response = await fetch(url, { next: { revalidate: 60 } });

    if (!response.ok) {
      throw new Error(`Failed to fetch live games for ${sport}`);
    }

    const payload = await response.json();
    const events = Array.isArray(payload.events) ? payload.events : [];
    return events.map((event: any) => parseEvent(event, sport));
  });

  const results = await Promise.allSettled(fetches);
  const games = results
    .filter((result): result is PromiseFulfilledResult<Game[]> => result.status === 'fulfilled')
    .flatMap((result) => result.value);

  if (games.length > 0 || results.some((result) => result.status === 'fulfilled')) {
    return games;
  }

  throw new Error('Unable to load live games from ESPN.');
}

export async function getLiveGameById(id: string, requestedDate?: string): Promise<Game | undefined> {
  const today = new Date();
  const dates = [
    requestedDate,
    today.toISOString().slice(0, 10),
    new Date(today.getTime() + 86400000).toISOString().slice(0, 10)
  ].filter((date, index, array): date is string => Boolean(date) && array.indexOf(date) === index);

  for (const date of dates) {
    const games = await getLiveGamesByDate(date);
    const game = games.find((item) => item.id === id);
    if (game) {
      return game;
    }
  }

  return undefined;
}

export const liveSportsDataSource = DATA_SOURCE;

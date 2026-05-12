import Link from 'next/link';
import type { Game } from '../lib/types';
import { BroadcastInfo } from './BroadcastInfo';
import { StatusBadge } from './StatusBadge';

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function captionText(game: Game) {
  if (game.fighterOne && game.fighterTwo) {
    return `${game.fighterOne} vs ${game.fighterTwo}`;
  }
  return `${game.awayTeam || ''} @ ${game.homeTeam || ''}`;
}

function gameDetailsHref(game: Game) {
  const date = new Date(game.startTime);
  const queryDate = Number.isNaN(date.getTime()) ? '' : `?date=${date.toISOString().slice(0, 10)}`;
  return `/games/${game.id}${queryDate}`;
}

export function GameCard({ game }: { game: Game }) {
  return (
    <article className="group rounded-3xl border border-[#3A244F] bg-[#120D1C] p-5 shadow-xl transition hover:-translate-y-0.5 hover:border-[#8B5CF6] hover:shadow-[#8B5CF6]/20">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#A89BB8]">
            {game.sport} - {game.league}
          </p>
          <div className="mt-3 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-[#F8F7FF]">{captionText(game)}</h2>
            <div className="flex items-center gap-3">
              {game.awayLogo && <img src={game.awayLogo} alt={game.awayTeam || 'away team'} className="h-10 w-10 rounded-full border border-[#3A244F] object-contain bg-[#1A1226]" />}
              {game.homeLogo && <img src={game.homeLogo} alt={game.homeTeam || 'home team'} className="h-10 w-10 rounded-full border border-[#3A244F] object-contain bg-[#1A1226]" />}
            </div>
          </div>
        </div>
        <StatusBadge status={game.status} />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-[#1A1226] p-4">
          <p className="text-xs uppercase text-[#A89BB8]">Start</p>
          <p className="mt-2 text-lg text-[#F8F7FF]">{formatTime(game.startTime)}</p>
          <p className="mt-1 text-sm text-[#A89BB8]">{game.venue || 'Venue pending'}</p>
        </div>

        <div className="rounded-3xl bg-[#1A1226] p-4">
          <p className="text-xs uppercase text-[#A89BB8]">Score</p>
          <p className="mt-2 text-lg text-[#F8F7FF]">
            {game.homeScore != null && game.awayScore != null ? `${game.awayScore} - ${game.homeScore}` : 'TBD'}
          </p>
          <p className="mt-1 text-sm text-[#A89BB8]">Where to watch</p>
        </div>
      </div>

      <div className="mt-5">
        <BroadcastInfo broadcastOptions={game.broadcastOptions} />
      </div>

      <Link href={gameDetailsHref(game)} className="mt-6 inline-flex items-center justify-center rounded-full bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-[#F8F7FF] transition hover:bg-[#5B21B6] hover:shadow-lg hover:shadow-[#8B5CF6]/30">
        Game Details
      </Link>
    </article>
  );
}

import { notFound } from 'next/navigation';
import { BroadcastInfo } from '../../../components/BroadcastInfo';
import { NavBar } from '../../../components/NavBar';
import { getGameById } from '../../../lib/sports-api';

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

export default async function GameDetailPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams?: { date?: string };
}) {
  const game = await getGameById(params.id, searchParams?.date);

  if (!game) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <NavBar />
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-4xl border border-[#3A244F] bg-[#120D1C] p-8 shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[#8B5CF6]">{game.league} - {game.sport}</p>
              <h1 className="mt-3 text-4xl font-semibold text-[#F8F7FF]">
                {game.fighterOne && game.fighterTwo ? `${game.fighterOne} vs ${game.fighterTwo}` : `${game.awayTeam} @ ${game.homeTeam}`}
              </h1>
            </div>
            <div className="space-y-2 rounded-3xl bg-[#1A1226] p-5 text-sm text-[#A89BB8]">
              <p>Status: <span className="font-semibold text-[#F8F7FF]">{game.status}</span></p>
              <p>Start: <span className="font-semibold text-[#F8F7FF]">{formatDateTime(game.startTime)}</span></p>
              <p>Venue: <span className="font-semibold text-[#F8F7FF]">{game.venue || 'TBA'}</span></p>
              <p>Last Updated: <span className="font-semibold text-[#F8F7FF]">{new Date().toLocaleString()}</span></p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {game.awayLogo && <img src={game.awayLogo} alt={game.awayTeam || 'away team'} className="h-20 w-20 rounded-full border border-[#3A244F] object-contain bg-[#1A1226]" />}
            {game.homeLogo && <img src={game.homeLogo} alt={game.homeTeam || 'home team'} className="h-20 w-20 rounded-full border border-[#3A244F] object-contain bg-[#1A1226]" />}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#3A244F] bg-[#1A1226] p-6">
              <h2 className="text-lg font-semibold text-[#F8F7FF]">Match details</h2>
              <div className="mt-5 space-y-4 text-[#A89BB8]">
                <p><span className="font-semibold text-[#F8F7FF]">League:</span> {game.league}</p>
                <p><span className="font-semibold text-[#F8F7FF]">Sport:</span> {game.sport}</p>
                {game.homeScore != null && game.awayScore != null && (
                  <p><span className="font-semibold text-[#F8F7FF]">Score:</span> {game.awayScore} - {game.homeScore}</p>
                )}
                <p><span className="font-semibold text-[#F8F7FF]">Region availability:</span> {game.broadcastOptions.map((option) => option.region).filter((value, index, array) => array.indexOf(value) === index).join(', ')}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#3A244F] bg-[#1A1226] p-6">
              <h2 className="text-lg font-semibold text-[#F8F7FF]">Broadcast providers</h2>
              <div className="mt-5 space-y-4">
                <BroadcastInfo broadcastOptions={game.broadcastOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

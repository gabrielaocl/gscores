'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Game } from '../lib/types';
import { GameCard } from './GameCard';
import { SearchBar } from './SearchBar';
import { SportFilter } from './SportFilter';
import { DateSelector } from './DateSelector';

const initialDate = new Date().toISOString().slice(0, 10);

export function HomeDashboard() {
  const [query, setQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('All');
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState('');

  useEffect(() => {
    async function loadGames() {
      setLoading(true);
      setError(null);
      setGames([]);

      try {
        const response = await fetch(`/api/live-games?date=${selectedDate}`, { cache: 'no-store' });
        const payload = await response.json();

        if (!response.ok || payload.error) {
          throw new Error(payload.error || 'Unable to load live games.');
        }

        setGames(payload.games || []);
        setDataSource(payload.dataSource || 'ESPN public API');
      } catch (fetchError) {
        setError((fetchError as Error).message || 'Unable to load live scores.');
      } finally {
        setLoading(false);
      }
    }

    loadGames();
  }, [selectedDate]);

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSport = selectedSport === 'All' || game.sport === selectedSport;
      const matchesSearch = query.length === 0 || [game.sport, game.league, game.homeTeam, game.awayTeam, game.fighterOne, game.fighterTwo]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(query.toLowerCase()));
      return matchesSport && matchesSearch;
    });
  }, [games, query, selectedSport]);

  const liveGames = filteredGames.filter((game) => game.status === 'Live');

  const skeletonCards = Array.from({ length: 3 }, (_, index) => (
    <div key={index} className="rounded-3xl border border-[#3A244F] bg-[#120D1C] p-6 shadow-xl">
      <div className="h-5 w-2/3 animate-pulse rounded-full bg-[#1A1226]" />
      <div className="mt-6 space-y-4">
        <div className="h-20 animate-pulse rounded-3xl bg-[#1A1226]" />
        <div className="h-12 animate-pulse rounded-3xl bg-[#1A1226]" />
      </div>
    </div>
  ));

  return (
    <section className="space-y-8">
      <header className="flex items-center justify-between rounded-3xl border border-[#3A244F] bg-[#120D1C] p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[#F8F7FF]">gscores</h1>
        <DateSelector selectedDate={selectedDate} onChange={setSelectedDate} />
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <SearchBar value={query} onChange={setQuery} />
          <SportFilter selected={selectedSport} onSelect={setSelectedSport} />

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {skeletonCards}
            </div>
          ) : error ? (
            <div className="rounded-4xl border border-red-700/50 bg-[#120D1C] p-12 text-center text-red-400">
              {error.includes('API key') ? 'API key required to load live scores.' : error}
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="rounded-4xl border border-dashed border-[#3A244F] bg-[#1A1226] p-12 text-center text-[#A89BB8]">
              No games found for this date.
            </div>
          ) : (
            <>
              {liveGames.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-[#F8F7FF] mb-4">Live Now</h2>
                  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {liveGames.map((game) => (
                      <GameCard key={game.id} game={game} />
                    ))}
                  </div>
                </div>
              )}
              <div>
                <h2 className="text-xl font-semibold text-[#F8F7FF] mb-4">Upcoming Games</h2>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredGames.filter(g => g.status !== 'Live').map((game) => (
                    <GameCard key={game.id} game={game} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="rounded-3xl border border-[#3A244F] bg-[#120D1C] p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[#F8F7FF]">Quick overview</h2>
          <p className="mt-3 text-sm text-[#A89BB8]">Live games and the next available matchups for selected filters.</p>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-[#1A1226] p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-[#A89BB8]">Live now</p>
              <p className="mt-2 text-3xl font-semibold text-[#F8F7FF]">{liveGames.length}</p>
            </div>
            <div className="rounded-3xl bg-[#1A1226] p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-[#A89BB8]">Games found</p>
              <p className="mt-2 text-3xl font-semibold text-[#F8F7FF]">{filteredGames.length}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

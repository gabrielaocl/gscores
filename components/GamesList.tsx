'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Game } from '../lib/types';
import { GameCard } from './GameCard';
import { SearchBar } from './SearchBar';
import { SportFilter } from './SportFilter';
import { DateSelector } from './DateSelector';

const initialDate = new Date().toISOString().slice(0, 10);

export function GamesList() {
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
  }, [games, selectedSport, query]);

  const skeletonCards = Array.from({ length: 3 }, (_, index) => (
    <div key={index} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/30">
      <div className="h-5 w-2/3 animate-pulse rounded-full bg-slate-700" />
      <div className="mt-6 space-y-4">
        <div className="h-20 animate-pulse rounded-3xl bg-slate-800" />
        <div className="h-12 animate-pulse rounded-3xl bg-slate-800" />
      </div>
    </div>
  ));

  return (
    <section className="space-y-8">
      <div className="rounded-4xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/10">
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-100">All Games</h1>
            <p className="mt-3 text-slate-400">Browse every scheduled, live, and final game across supported sports.</p>
          </div>
          <p className="text-sm text-slate-500">Data source: {dataSource || 'ESPN public API'}</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <SearchBar value={query} onChange={setQuery} />
          <SportFilter selected={selectedSport} onSelect={setSelectedSport} />
        </div>
        <DateSelector selectedDate={selectedDate} onChange={setSelectedDate} />
      </div>

      {loading ? (
        <div className="grid gap-6 xl:grid-cols-2">{skeletonCards}</div>
      ) : error ? (
        <div className="rounded-4xl border border-red-700/50 bg-slate-900/80 p-12 text-center text-red-300">
          {error.includes('API key') ? 'API key required to load live scores.' : error}
        </div>
      ) : filteredGames.length === 0 ? (
        <div className="rounded-4xl border border-dashed border-slate-700 bg-slate-900/80 p-12 text-center text-slate-400">
          No games found for this date.
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </section>
  );
}

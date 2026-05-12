import { GamesList } from '../../components/GamesList';
import { NavBar } from '../../components/NavBar';

export default function GamesPage() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <GamesList />
      </div>
    </main>
  );
}

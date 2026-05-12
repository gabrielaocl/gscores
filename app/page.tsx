import { HomeDashboard } from '../components/HomeDashboard';
import { NavBar } from '../components/NavBar';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <HomeDashboard />
      </div>
    </main>
  );
}

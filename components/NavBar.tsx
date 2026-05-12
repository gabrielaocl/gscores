import Link from 'next/link';

export function NavBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#3A244F]/70 bg-[#08060D]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img src="/logo/gscores-logo.svg" alt="gscores" className="h-8 w-8" />
          <Link href="/" className="text-lg font-bold text-[#F8F7FF] hover:text-[#8B5CF6] transition">
            gscores
          </Link>
        </div>
        <nav className="flex items-center gap-6 text-sm text-[#A89BB8]">
          <Link href="/" className="transition hover:text-[#F8F7FF]">
            Home
          </Link>
          <Link href="/games" className="transition hover:text-[#F8F7FF]">
            Games
          </Link>
        </nav>
      </div>
    </header>
  );
}

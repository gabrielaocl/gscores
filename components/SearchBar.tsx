'use client';

export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="rounded-3xl border border-[#3A244F] bg-[#120D1C] p-4 shadow-sm">
      <label className="block text-sm font-semibold text-[#F8F7FF]">Search teams, league, or event</label>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="e.g. Lakers, NHL, UFC"
        className="mt-3 w-full rounded-2xl border border-[#3A244F] bg-[#1A1226] px-4 py-3 text-[#F8F7FF] outline-none transition focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/30"
      />
    </div>
  );
}

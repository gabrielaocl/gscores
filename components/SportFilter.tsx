'use client';

const sports = ['All', 'NBA', 'NHL', 'NFL', 'College Football', 'College Basketball', 'MLB', 'Soccer', 'UFC / MMA'];

export function SportFilter({ selected, onSelect }: { selected: string; onSelect: (sport: string) => void }) {
  return (
    <div className="flex flex-wrap gap-3 rounded-3xl border border-[#3A244F] bg-[#120D1C] p-4">
      {sports.map((sport) => (
        <button
          key={sport}
          type="button"
          onClick={() => onSelect(sport)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selected === sport ? 'bg-[#8B5CF6] text-[#F8F7FF] shadow-lg shadow-[#8B5CF6]/30' : 'bg-[#1A1226] text-[#A89BB8] hover:bg-[#3A244F]'}`}
        >
          {sport}
        </button>
      ))}
    </div>
  );
}

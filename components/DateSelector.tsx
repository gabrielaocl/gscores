'use client';

const today = new Date().toISOString().slice(0, 10);
const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

export function DateSelector({ selectedDate, onChange }: { selectedDate: string; onChange: (date: string) => void }) {
  return (
    <div className="rounded-3xl border border-[#3A244F] bg-[#120D1C] p-4 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#F8F7FF]">Filter by date</p>
          <p className="text-sm text-[#A89BB8]">View games on a specific day.</p>
        </div>
        <input
          type="date"
          value={selectedDate}
          onChange={(event) => onChange(event.target.value)}
          className="rounded-2xl border border-[#3A244F] bg-[#1A1226] px-3 py-2 text-[#F8F7FF] outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/30"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => onChange(today)} className="rounded-full bg-[#8B5CF6] px-4 py-2 text-sm font-semibold text-[#F8F7FF] hover:bg-[#5B21B6] transition">
          Today
        </button>
        <button type="button" onClick={() => onChange(tomorrow)} className="rounded-full bg-[#1A1226] px-4 py-2 text-sm font-semibold text-[#A89BB8] hover:bg-[#3A244F] transition">
          Tomorrow
        </button>
      </div>
    </div>
  );
}

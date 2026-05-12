import type { BroadcastOption } from '../lib/types';

export function BroadcastInfo({ broadcastOptions }: { broadcastOptions: BroadcastOption[] }) {
  return (
    <div className="space-y-3">
      {broadcastOptions.map((option, index) => (
        <div key={`${option.region}-${option.network}-${index}`} className="flex flex-col gap-1 rounded-3xl border border-[#3A244F] bg-[#1A1226] p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm uppercase tracking-[0.2em] text-[#A89BB8]">{option.region}</span>
            <span className="rounded-full bg-[#3A244F] px-3 py-1 text-xs uppercase text-[#F8F7FF]">{option.type}</span>
          </div>
          <p className="text-base font-semibold text-[#F8F7FF]">{option.network}</p>
        </div>
      ))}
    </div>
  );
}

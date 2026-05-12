export function StatusBadge({ status }: { status: 'Scheduled' | 'Live' | 'Final' }) {
  const classes = {
    Scheduled: 'bg-[#1A1226] text-[#A89BB8]',
    Live: 'bg-[#DC2626] text-[#F8F7FF] shadow-[0_0_0_1px_rgba(220,38,38,0.3)] animate-pulse',
    Final: 'bg-[#3A244F] text-[#F8F7FF]'
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${classes[status]}`}>
      {status}
    </span>
  );
}

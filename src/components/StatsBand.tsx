const STATS = [
  { n: '2,400+', l: 'Quests added' },
  { n: '14K', l: 'Questers' },
  { n: '38', l: 'Cities covered' },
  { n: '1.2M', l: 'XP awarded' },
];

export default function StatsBand() {
  return (
    <div className="flex flex-wrap bg-ink border-t-3 border-cloud" style={{ borderTopWidth: 3 }}>
      {STATS.map((s, i) => (
        <div
          key={s.l}
          className={`flex-1 min-w-[140px] text-center py-4 px-2 ${
            i < STATS.length - 1 ? 'border-r-2 border-cloud/20' : ''
          }`}
        >
          <div className="font-pixel text-sm text-marigold">{s.n}</div>
          <div className="mt-1.5 font-body font-bold text-[11px] text-cloud/70">{s.l}</div>
        </div>
      ))}
    </div>
  );
}

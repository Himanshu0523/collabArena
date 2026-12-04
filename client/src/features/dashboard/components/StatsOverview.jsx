import { useSelector } from 'react-redux';
import { Activity, Swords, Target, Trophy } from 'lucide-react';

export default function StatsOverview() {
  const { user } = useSelector((state) => state.auth);
  const totalBattles = Number(user?.totalBattles) || 0;
  const wins = Number(user?.wins) || 0;
  const winRate = totalBattles > 0 ? Math.round((wins / totalBattles) * 100) : 0;

  const stats = [
    { label: 'ELO rating', value: (Number(user?.elo) || 1200).toLocaleString(), detail: 'Current rating', icon: Trophy },
    { label: 'Battles played', value: totalBattles.toLocaleString(), detail: 'Completed matches', icon: Swords },
    { label: 'Victories', value: wins.toLocaleString(), detail: 'Matches won', icon: Activity },
    { label: 'Win rate', value: `${winRate}%`, detail: 'Wins / battles', icon: Target },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map(({ label, value, detail, icon: Icon }) => (
        <article key={label} className="min-w-0 rounded-xl border border-white/[0.08] bg-[#0a1515]/75 p-4 transition hover:border-emerald-300/20 hover:bg-[#0c1b18] sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium text-slate-400">{label}</span>
            <Icon size={17} className="shrink-0 text-emerald-300/80" />
          </div>
          <p className="font-mono text-2xl font-semibold tabular-nums tracking-tight text-white sm:text-3xl">{value}</p>
          <p className="mt-1.5 text-[10px] text-slate-500">{detail}</p>
        </article>
      ))}
    </div>
  );
}

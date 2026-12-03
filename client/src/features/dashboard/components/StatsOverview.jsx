import { useSelector } from "react-redux";
import { Activity, Swords, Trophy, TrendingUp } from "lucide-react";

const number = (value) => value === null || value === undefined ? "—" : Number(value).toLocaleString();

export default function StatsOverview() {
  const { user } = useSelector((state) => state.auth);
  const battles = user?.totalBattles ?? user?.battles;
  const wins = user?.wins;
  const winRate = typeof battles === "number" && battles > 0 && typeof wins === "number"
    ? `${Math.round((wins / battles) * 100)}%`
    : "—";

  const stats = [
    { label: "ELO rating", value: number(user?.elo ?? user?.rating), icon: TrendingUp, color: "text-violet-200", tint: "bg-violet-400/10" },
    { label: "Battles played", value: number(battles), icon: Swords, color: "text-cyan-200", tint: "bg-cyan-400/10" },
    { label: "Victories", value: number(wins), icon: Trophy, color: "text-amber-200", tint: "bg-amber-400/10" },
    { label: "Win rate", value: winRate, icon: Activity, color: "text-emerald-200", tint: "bg-emerald-400/10" },
  ];

  return (
    <div className="grid gap-3 grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, color, tint }) => (
        <div key={label} className="surface-card p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium text-slate-500">{label}</p>
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tint} ${color}`}><Icon size={17} /></span>
          </div>
          <p className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">{value}</p>
          <p className="mt-1 text-[11px] text-slate-600">Account metric</p>
        </div>
      ))}
    </div>
  );
}

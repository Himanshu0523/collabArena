import { Link } from 'react-router-dom';
import { ArrowUpRight, Swords } from 'lucide-react';

export default function RecentBattles() {
  return (
    <div className="rounded-xl border border-dashed border-white/10 bg-black/10 px-5 py-10 text-center">
      <span className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-200"><Swords size={20}/></span>
      <h3 className="text-sm font-semibold text-white">Your match history will appear here</h3>
      <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-slate-500">Battle results and rating changes will show once they are returned by your account history service.</p>
      <Link to="/arena" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 transition hover:text-emerald-200">Start your first battle <ArrowUpRight size={14}/></Link>
    </div>
  );
}

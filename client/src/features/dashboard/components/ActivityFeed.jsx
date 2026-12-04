import { Link } from 'react-router-dom';
import { Activity, ArrowUpRight } from 'lucide-react';

export default function ActivityFeed() {
  return (
    <div className="flex min-h-[220px] flex-col items-start justify-center rounded-xl border border-dashed border-white/10 bg-black/10 p-5">
      <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-200"><Activity size={18}/></span>
      <h3 className="text-sm font-semibold text-white">No new events yet</h3>
      <p className="mt-1.5 text-xs leading-5 text-slate-500">Completed matches, practice milestones, and achievements will appear here when available.</p>
      <Link to="/problems" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 transition hover:text-emerald-200">Explore problems <ArrowUpRight size={14}/></Link>
    </div>
  );
}

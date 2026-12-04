import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  Activity, ArrowUpRight, Award, CalendarDays, Code2, Crown,
  ExternalLink, Flame, Globe2, MapPin, ShieldCheck, Swords,
  Target, Trophy, UserRound
} from "lucide-react";
import { profileApi } from "../api/profileApi";

const asNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

const formatDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
};

const getBattleRows = (payload) => {
  const candidates = [
    payload?.recentBattles,
    payload?.battleHistory,
    payload?.battles,
    payload?.data?.recentBattles,
    payload?.data?.battleHistory,
    payload?.data?.battles,
  ];
  return candidates.find(Array.isArray) || [];
};

function Metric({ label, value, icon: Icon, tone = "text-emerald-300" }) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-slate-950/55 p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">{label}</span>
        <Icon size={16} className={tone} />
      </div>
      <p className="mt-3 font-mono text-2xl font-semibold tabular-nums text-slate-100">{value ?? "—"}</p>
    </div>
  );
}

function BattleRow({ battle, index }) {
  const result = String(battle.result || battle.status || battle.outcome || "").toLowerCase();
  const won = ["win", "won", "victory"].includes(result);
  const lost = ["loss", "lost", "defeat"].includes(result);
  const opponent = battle.opponent?.username || battle.opponent?.name || battle.opponentName || battle.opponent || "Opponent";
  const problem = battle.problem?.title || battle.problemTitle || battle.problemName || "Competitive match";
  const delta = asNumber(battle.eloDelta ?? battle.ratingDelta);
  const timestamp = formatDate(battle.completedAt || battle.createdAt || battle.date);

  return (
    <article className="grid gap-4 rounded-xl border border-white/[0.08] bg-slate-950/55 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
      <div className="flex min-w-0 items-start gap-3">
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs ${won ? "bg-emerald-400/10 text-emerald-300" : lost ? "bg-rose-400/10 text-rose-300" : "bg-slate-800 text-slate-400"}`}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-100">{opponent}</p>
          <p className="mt-1 truncate text-xs text-slate-400">{problem}</p>
          <p className="mt-2 text-xs text-slate-500">{timestamp || "Date unavailable"}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <span className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${won ? "bg-emerald-400/10 text-emerald-300" : lost ? "bg-rose-400/10 text-rose-300" : "bg-slate-800 text-slate-300"}`}>
          {won ? "Win" : lost ? "Loss" : result || "Completed"}
        </span>
        <span className={`min-w-16 text-right font-mono text-sm tabular-nums ${delta > 0 ? "text-emerald-300" : delta < 0 ? "text-rose-300" : "text-slate-400"}`}>
          {delta === null ? "—" : `${delta > 0 ? "+" : ""}${delta} ELO`}
        </span>
      </div>
    </article>
  );
}

export default function UserProfilePage() {
  const { user } = useSelector((state) => state.auth);
  const [statsResponse, setStatsResponse] = useState(null);
  const [statsStatus, setStatsStatus] = useState("loading");
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    let active = true;
    profileApi.getUserStats()
      .then((response) => {
        if (!active) return;
        setStatsResponse(response?.data || response);
        setStatsStatus("success");
      })
      .catch((error) => {
        if (!active) return;
        setStatsError(error?.message || "Unable to load profile statistics.");
        setStatsStatus("error");
      });
    return () => { active = false; };
  }, []);

  const profile = useMemo(() => ({
    name: user?.displayName || user?.name || user?.username || "Developer",
    username: user?.username ? `@${user.username}` : null,
    email: user?.email || null,
    avatar: user?.avatar || user?.avatarUrl || user?.profilePicture || user?.photoURL || null,
    bio: user?.bio || user?.about || null,
    location: user?.location || user?.country || null,
    website: user?.website || user?.portfolio || null,
    joined: formatDate(user?.createdAt || user?.joinedAt),
    elo: asNumber(statsResponse?.elo ?? statsResponse?.rating ?? statsResponse?.stats?.elo ?? user?.elo ?? user?.rating),
    wins: asNumber(statsResponse?.wins ?? statsResponse?.stats?.wins ?? user?.wins),
    battles: asNumber(statsResponse?.totalBattles ?? statsResponse?.battles ?? statsResponse?.stats?.totalBattles ?? user?.totalBattles),
    streak: asNumber(statsResponse?.winStreak ?? statsResponse?.streak ?? statsResponse?.stats?.winStreak ?? user?.winStreak),
    rank: asNumber(statsResponse?.rank ?? statsResponse?.globalRank ?? statsResponse?.stats?.rank ?? user?.rank),
  }), [user, statsResponse]);

  const battles = useMemo(() => getBattleRows(statsResponse), [statsResponse]);
  const winRate = profile.battles > 0 && profile.wins !== null
    ? Math.round((profile.wins / profile.battles) * 100)
    : null;
  const initials = profile.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "D";

  return (
    <main className="min-h-screen bg-[#080f17] px-4 pb-12 pt-24 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-emerald-400/[0.07] blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/[0.05] blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.12) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "linear-gradient(to bottom, black, transparent 85%)" }} />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <header className="mb-7 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.8)]" />
              Player identity / 01
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">User Profile</h1>
            <p className="mt-2 text-sm text-slate-400">Your competitive identity, performance and match record.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/arena" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300 transition hover:border-emerald-300/30 hover:text-emerald-200">
              <Swords size={16} /> Arena
            </Link>
            <Link to="/settings" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300 transition hover:border-emerald-300/30 hover:text-emerald-200">
              <UserRound size={16} /> Account
            </Link>
          </div>
        </header>

        <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="space-y-5">
            <section className="overflow-hidden rounded-2xl border border-emerald-300/20 bg-gradient-to-br from-emerald-300/[0.12] via-slate-900/90 to-slate-950 shadow-[0_20px_70px_rgba(0,0,0,.24)]">
              <div className="h-24 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,.22),transparent_70%)]" />
              <div className="-mt-14 px-5 pb-5">
                <div className="relative inline-flex">
                  {profile.avatar ? (
                    <img src={profile.avatar} alt="" className="h-24 w-24 rounded-2xl border-2 border-emerald-300/70 object-cover shadow-[0_0_28px_rgba(52,211,153,.18)]" />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-emerald-300/70 bg-slate-800 text-2xl font-semibold text-emerald-200 shadow-[0_0_28px_rgba(52,211,153,.18)]">{initials}</div>
                  )}
                  <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-[3px] border-slate-900 bg-emerald-400" title="Signed in" />
                </div>
                <div className="mt-4">
                  <h2 className="text-xl font-semibold tracking-tight">{profile.name}</h2>
                  {profile.username && <p className="mt-1 text-sm text-slate-400">{profile.username}</p>}
                  {profile.email && <p className="mt-2 break-all text-xs text-slate-500">{profile.email}</p>}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {profile.elo !== null && <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-medium text-emerald-200"><Trophy size={13} /> {profile.elo.toLocaleString()} ELO</span>}
                  {profile.rank !== null && <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"><Crown size={13} /> Rank #{profile.rank}</span>}
                </div>
                <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4 text-sm">
                  {profile.location && <p className="flex items-center gap-2 text-slate-400"><MapPin size={15} className="text-emerald-300" />{profile.location}</p>}
                  {profile.joined && <p className="flex items-center gap-2 text-slate-400"><CalendarDays size={15} className="text-emerald-300" />Joined {profile.joined}</p>}
                  {profile.website && <a href={profile.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 break-all text-emerald-300 hover:text-emerald-200"><Globe2 size={15} />Portfolio <ExternalLink size={12} /></a>}
                  {!profile.location && !profile.joined && !profile.website && <p className="text-xs text-slate-500">Add profile details to show more about yourself.</p>}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-slate-900/75 p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold">Profile overview</h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Bio</span>
              </div>
              <p className="text-sm leading-6 text-slate-300">{profile.bio || "No bio added yet. Your profile description will appear here when you add one."}</p>
              <div className="mt-5 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs text-slate-500">
                <ShieldCheck size={15} className="text-emerald-300" /> Authenticated account
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-slate-900/75 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold"><Activity size={16} className="text-emerald-300" /> Performance snapshot</div>
              {statsStatus === "loading" ? (
                <div className="mt-4 space-y-3"><div className="h-2 animate-pulse rounded bg-slate-700" /><div className="h-2 w-2/3 animate-pulse rounded bg-slate-700" /></div>
              ) : statsStatus === "error" ? (
                <p className="mt-3 text-xs leading-5 text-amber-200/80">{statsError}</p>
              ) : (
                <div className="mt-4 space-y-3">
                  <div className="flex justify-between text-xs"><span className="text-slate-400">Win rate</span><span className="font-mono tabular-nums text-slate-200">{winRate === null ? "—" : `${winRate}%`}</span></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-emerald-400 transition-all" style={{ width: `${winRate === null ? 0 : Math.min(100, Math.max(0, winRate))}%` }} /></div>
                  <p className="text-xs text-slate-500">Calculated from the returned battle totals.</p>
                </div>
              )}
            </section>
          </aside>

          <section className="min-w-0 space-y-5">
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              <Metric label="ELO rating" value={profile.elo?.toLocaleString()} icon={Trophy} />
              <Metric label="Battles" value={profile.battles?.toLocaleString()} icon={Swords} tone="text-cyan-300" />
              <Metric label="Wins" value={profile.wins?.toLocaleString()} icon={Award} tone="text-emerald-300" />
              <Metric label="Win streak" value={profile.streak?.toLocaleString()} icon={Flame} tone="text-amber-300" />
            </div>

            <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-900/75">
              <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold">Battle history</h2>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400">{battles.length} RECORDS</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">Completed competitive matches returned by your profile statistics.</p>
                </div>
                <Link to="/arena" className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200">Enter arena <ArrowUpRight size={14} /></Link>
              </div>

              {statsStatus === "loading" ? (
                <div className="space-y-3 p-5">{[0, 1, 2].map((item) => <div key={item} className="h-20 animate-pulse rounded-xl bg-slate-800/70" />)}</div>
              ) : statsStatus === "error" ? (
                <div className="p-10 text-center"><Activity size={24} className="mx-auto text-amber-300" /><p className="mt-3 text-sm font-medium text-slate-200">Battle history unavailable</p><p className="mt-1 text-xs text-slate-500">{statsError}</p></div>
              ) : battles.length ? (
                <div className="space-y-3 p-4 sm:p-5">{battles.map((battle, index) => <BattleRow key={battle._id || battle.id || battle.battleId || index} battle={battle} index={index} />)}</div>
              ) : (
                <div className="px-5 py-14 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-300"><Code2 size={21} /></div>
                  <h3 className="mt-4 text-sm font-semibold text-slate-200">No battle records returned</h3>
                  <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">When completed matches are available from the profile API, they will appear here. No sample matches are displayed.</p>
                  <Link to="/arena" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"><Swords size={15} /> Find a match</Link>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-gradient-to-r from-slate-900/90 to-emerald-950/30 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300">Next objective</p>
                  <h2 className="mt-2 text-lg font-semibold">Keep building your competitive record.</h2>
                  <p className="mt-1 text-sm text-slate-400">Practice, compete and review your progress as real match data arrives.</p>
                </div>
                <Link to="/problems" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-emerald-300/25 bg-emerald-300/10 px-4 py-2.5 text-sm font-medium text-emerald-200 transition hover:bg-emerald-300/15">Explore problems <ArrowUpRight size={15} /></Link>
              </div>
            </section>
          </section>
        </div>
      </div>
    </main>
  );
}

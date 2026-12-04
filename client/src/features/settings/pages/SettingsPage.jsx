import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Bell, ShieldCheck, UserRound, SlidersHorizontal, Save, LockKeyhole, MonitorCog } from 'lucide-react';

const panel = 'rounded-2xl border border-white/[0.09] bg-[#111d1c]/85 shadow-[0_18px_55px_rgba(0,0,0,.18)] backdrop-blur-xl';

export default function SettingsPage() {
  const user = useSelector((state) => state.auth.user);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [matchAlerts, setMatchAlerts] = useState(true);
  const [compact, setCompact] = useState(false);
  const [saved, setSaved] = useState(false);
  const name = user?.username || user?.name || 'Developer';
  const email = user?.email || 'Not available';

  const Toggle = ({ checked, onChange, label, description }) => <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-black/15 p-4"><span className="min-w-0"><span className="block text-sm font-medium text-slate-200">{label}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span></span><input type="checkbox" checked={checked} onChange={(e)=>{onChange(e.target.checked);setSaved(false);}} className="h-4 w-4 shrink-0 accent-emerald-400"/></label>;

  return <main className="cc-page-shell min-h-screen px-4 pb-14 pt-8 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-[1120px]">
    <header className="mb-6"><p className="mb-3 font-mono text-[10px] tracking-[.2em] text-emerald-200/70">WORKSPACE / CONFIGURATION</p><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Settings <span className="text-emerald-300">& preferences</span></h1><p className="mt-2 text-sm text-slate-400">Manage your account details and control your workspace experience.</p></header>
    <div className="grid items-start gap-5 lg:grid-cols-[.72fr_1.28fr]">
      <aside className="space-y-4"><section className={`${panel} p-5`}><div className="mb-4 flex items-center gap-2"><UserRound size={17} className="text-emerald-300"/><h2 className="font-semibold">Account profile</h2></div><div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-emerald-300 to-teal-700 text-lg font-bold text-[#05251b]">{name.charAt(0).toUpperCase()}</div><p className="mt-3 font-semibold">{name}</p><p className="mt-1 break-all text-xs text-slate-500">{email}</p><p className="mt-4 rounded-lg border border-white/[0.07] bg-black/15 px-3 py-2 text-[11px] leading-5 text-slate-500">Profile fields are read from your authenticated account. Edit-profile support depends on the account API.</p></section>
      <section className={`${panel} p-5`}><div className="mb-3 flex items-center gap-2"><ShieldCheck size={17} className="text-emerald-300"/><h2 className="font-semibold">Security</h2></div><p className="text-xs leading-5 text-slate-400">Your session is protected by the existing authentication flow.</p><div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-300/15 bg-emerald-300/[0.05] p-3 text-xs text-emerald-200"><LockKeyhole size={14}/> Authenticated session</div></section></aside>
      <div className="space-y-5"><section className={`${panel} p-5 sm:p-6`}><div className="mb-5 flex items-center gap-2"><Bell size={17} className="text-emerald-300"/><h2 className="font-semibold">Notifications</h2></div><div className="space-y-3"><Toggle checked={matchAlerts} onChange={setMatchAlerts} label="Match notifications" description="Show alerts for matchmaking and battle status updates."/><Toggle checked={emailAlerts} onChange={setEmailAlerts} label="Email updates" description="Preference placeholder; email delivery must be configured by the backend."/></div></section>
      <section className={`${panel} p-5 sm:p-6`}><div className="mb-5 flex items-center gap-2"><MonitorCog size={17} className="text-emerald-300"/><h2 className="font-semibold">Workspace</h2></div><div className="space-y-3"><Toggle checked={compact} onChange={setCompact} label="Compact information density" description="Use a denser layout preference in supported workspace components."/></div><div className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500"><SlidersHorizontal size={14} className="mt-0.5 shrink-0"/> Preferences are currently held in this page session only. Persistent profile settings need a settings API or storage contract.</div></section>
      <div className="flex flex-wrap items-center justify-between gap-3"><p aria-live="polite" className="text-xs text-slate-500">{saved?'Preferences updated for this session.':'Changes are local until a persistence endpoint is connected.'}</p><button onClick={()=>setSaved(true)} className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#05251b] transition hover:bg-emerald-300"><Save size={15}/> Apply for this session</button></div></div>
    </div>
  </div></main>;
}

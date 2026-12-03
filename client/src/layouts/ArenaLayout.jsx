import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Activity, Bell, Code2, LayoutDashboard, LogOut, Menu, Swords, Trophy, X,
} from 'lucide-react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useNotification } from '@/app/providers/NotificationContext';

const navigation = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Battle arena', to: '/arena', icon: Swords },
  { label: 'Practice', to: '/practice', icon: Code2 },
  { label: 'Problems', to: '/problems', icon: Code2 },
  { label: 'Leaderboard', to: '/leaderboard', icon: Trophy },
];

export default function ArenaLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const notificationContext = useNotification();
  const notifications = notificationContext?.notifications || [];

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logout('/login');
    } finally {
      setLoggingOut(false);
    }
  };

  const sidebar = (
    <aside className="flex h-full w-64 flex-col border-r border-white/[0.07] bg-[#0c1220]">
      <div className="flex h-20 items-center justify-between border-b border-white/[0.07] px-6">
        <NavLink to="/dashboard" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><Code2 size={21}/></span>
          <span><strong className="block text-sm text-white">CodeCollab</strong><span className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-500">Developer arena</span></span>
        </NavLink>
        <button type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-slate-400 hover:bg-white/5 lg:hidden"><X size={18}/></button>
      </div>
      <div className="px-4 pt-7">
        <p className="px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-600">Workspace</p>
        <nav className="mt-3 space-y-1">
          {navigation.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/arena'} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${isActive ? 'border border-violet-300/15 bg-violet-400/10 text-violet-100' : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'}`}>
              <Icon size={17}/>{label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="mt-auto border-t border-white/[0.07] p-4">
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/[0.035] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-sm font-bold text-white">{(user?.username || user?.name || 'U').slice(0,1).toUpperCase()}</div>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-white">{user?.username || user?.name || 'Developer'}</p><p className="truncate text-xs text-slate-500">{user?.email || 'Your account'}</p></div>
        </div>
        <button type="button" onClick={handleLogout} disabled={loggingOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 transition-colors hover:bg-rose-400/10 hover:text-rose-200 disabled:opacity-50"><LogOut size={16}/>{loggingOut ? 'Signing out…' : 'Sign out'}</button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#080b13] text-slate-100 lg:flex">
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">{sidebar}</div>
      {mobileOpen && <div className="fixed inset-0 z-50 lg:hidden"><button type="button" aria-label="Close navigation overlay" onClick={() => setMobileOpen(false)} className="absolute inset-0 bg-black/70"/><div className="relative h-full w-64">{sidebar}</div></div>}
      <div className="min-w-0 flex-1 lg:ml-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.07] bg-[#080b13]/90 px-4 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Open navigation" onClick={() => setMobileOpen(true)} className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"><Menu size={18}/></button>
            <div><p className="text-sm font-semibold text-white">Your workspace</p><p className="hidden text-[11px] text-slate-500 sm:block">Practice. Compete. Improve.</p></div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-emerald-300/10 bg-emerald-300/[0.05] px-3 py-1.5 text-[11px] text-emerald-200 sm:flex"><Activity size={13}/> Platform workspace</span>
            <button type="button" onClick={() => navigate('/dashboard')} aria-label={`Notifications: ${notifications.length}`} className="relative rounded-xl border border-white/10 p-2.5 text-slate-300 hover:bg-white/5"><Bell size={17}/>{notifications.length > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-500 px-1 text-[9px] font-bold text-white">{notifications.length > 9 ? '9+' : notifications.length}</span>}</button>
          </div>
        </header>
        <main className="min-h-[calc(100vh-4rem)] p-4 sm:p-7"><Outlet/></main>
      </div>
    </div>
  );
}

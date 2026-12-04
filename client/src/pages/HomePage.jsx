import { Link } from 'react-router-dom';
import {
  Code, Zap, Trophy, Users, Globe, Shield, Swords, Sparkles,
  ArrowRight, Play, TrendingUp, Clock,
  ChevronRight, Flame, CheckCircle, XCircle,
  BarChart2, Terminal, Award, ChevronUp
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductShowcase from '@/components/marketing/ProductShowcase';

// ─── Static Data ────────

const FEATURES = [
  {
    icon: Zap,
    title: 'Real-time Battles',
    description: 'Compete head-to-head with developers worldwide. See their code progress live as you race to the solution.',
    color: 'from-emerald-300 to-teal-300',
  },
  {
    icon: Trophy,
    title: 'Weekly Tournaments',
    description: 'Bracket-style tournaments every Sunday. Win ELO rating, badges, and bragging rights on the global leaderboard.',
    color: 'from-emerald-300 to-teal-300',
  },
  {
    icon: Shield,
    title: 'Skill-based Matching',
    description: 'Our ELO system matches you with opponents at your exact level — never a stomp, always a challenge.',
    color: 'from-emerald-300 to-teal-300',
  },
  {
    icon: BarChart2,
    title: 'Deep Analytics',
    description: 'Track speed, accuracy, and patterns across topics. Know exactly which data structures to fix next.',
    color: 'from-emerald-300 to-teal-300',
  },
  {
    icon: Terminal,
    title: '15+ Languages',
    description: 'Python, JavaScript, Java, C++, Go, Rust and more. Switch languages mid-battle if you dare.',
    color: 'from-emerald-300 to-teal-300',
  },
  {
    icon: Zap,
    title: 'AI Code Coach',
    description: 'After every battle, AI reviews your solution — time complexity, style, edge cases — in plain English.',
    color: 'from-emerald-300 to-teal-300',
  },
];

const LEADERBOARD = [
  { rank: 1, initials: 'RK', name: 'Rahul Kumar',   country: '🇮🇳', lang: 'Python',     elo: 2840, wins: 142, streak: 12, color: '#4F46E5' },
  { rank: 2, initials: 'JL', name: 'Ji-woo Lee',    country: '🇰🇷', lang: 'Go',         elo: 2790, wins: 131, streak: 8,  color: '#0EA5E9' },
  { rank: 3, initials: 'AO', name: 'Amara Osei',    country: '🇬🇭', lang: 'C++',        elo: 2755, wins: 118, streak: 5,  color: '#16A34A' },
  { rank: 4, initials: 'MP', name: 'Marco Pieri',   country: '🇮🇹', lang: 'JavaScript', elo: 2701, wins: 109, streak: 3,  color: '#D97706' },
  { rank: 5, initials: 'SN', name: 'Sneha Nair',    country: '🇮🇳', lang: 'Java',       elo: 2650, wins:  97, streak: 7,  color: '#DB2777' },
];

const TESTIMONIALS = [
  {
    initials: 'SC', name: 'Sarah Chen',    role: 'Software Engineer, Google',   color: '#4F46E5',
    content: 'Got my Google offer after 3 months on CodeCollab Arena. Real competition beats passive studying every time.',
    rating: 5,
  },
  {
    initials: 'MJ', name: 'Marcus Johnson', role: 'CS Student, MIT',             color: '#0EA5E9',
    content: 'The 7-day streak system is addictive in the best way. Solved more problems this month than all of last year.',
    rating: 5,
  },
  {
    initials: 'AR', name: 'Alex Rodriguez', role: 'Tech Lead, Stripe',           color: '#16A34A',
    content: 'I use it to stay sharp. The AI review after each battle is like having a senior engineer on call.',
    rating: 5,
  },
];

const ACTIVITY_FEED = [
  { type: 'win',    icon: Trophy,    color: 'text-yellow-400 bg-yellow-500/10', text: 'You beat Sara M. on Binary Search in 6m 32s',          time: '2 min ago' },
  { type: 'streak', icon: Flame,     color: 'text-orange-400 bg-orange-500/10', text: '🔥 7-day streak! You\'ve coded every day this week',   time: 'Today 9:00 AM' },
  { type: 'rank',   icon: TrendingUp, color: 'text-blue-400 bg-blue-500/10',    text: 'Ranked up to Silver II — top 15% globally',           time: 'Yesterday' },
  { type: 'loss',   icon: XCircle,   color: 'text-red-400 bg-red-500/10',       text: 'Tough loss vs Rahul K. on Dynamic Programming. Rematch?', time: 'Yesterday' },
  { type: 'badge',  icon: Award,     color: 'text-emerald-400 bg-emerald-500/10', text: 'Earned badge: "Speed Demon" — solved in under 3 min', time: '2 days ago' },
];

const STEPS = [
  { step: '01', title: 'Create your profile', description: 'Sign up, pick your languages, and set your skill level. Takes 60 seconds.', color: 'from-blue-500 to-teal-500' },
  { step: '02', title: 'Choose a mode',       description: 'Quick battle, ranked match, daily challenge, or join a live tournament.', color: 'from-emerald-500 to-pink-500' },
  { step: '03', title: 'Battle & improve',    description: 'Race to solve, earn ELO, get AI review, and watch your skills compound.', color: 'from-orange-500 to-red-500' },
];

// ─── Lightweight decorative background ───────────────────────────────────────
function FloatingBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="premium-grid absolute inset-0 opacity-60" />
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]" />
    </div>
  );
}

// ─── Live Battle Component ───────────────────────────────────────────────────

// ─── Today's Challenge Component ─────────────────────────────────────────────

function TodaysChallenge() {
  const [language, setLanguage] = useState('python');

  const snippets = {
    python: `def max_subarray(nums):
    # Kadane's Algorithm
    max_sum = cur = nums[0]
    for n in nums[1:]:
        cur = max(n, cur + n)
        max_sum = max(max_sum, cur)
    return max_sum`,
    javascript: `function maxSubArray(nums) {
    // Kadane's Algorithm
    let maxSum = nums[0], cur = nums[0];
    for (let i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i]);
        maxSum = Math.max(maxSum, cur);
    }
    return maxSum;
}`,
    java: `public int maxSubArray(int[] nums) {
    int maxSum = nums[0], cur = nums[0];
    for (int i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i]);
        maxSum = Math.max(maxSum, cur);
    }
    return maxSum;
}`,
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 h-full flex flex-col justify-between relative z-10">
      <div>
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs font-medium text-orange-400 mb-1 uppercase tracking-wider">Daily Challenge</p>
            <h3 className="text-white font-semibold text-lg">Maximum Subarray</h3>
          </div>
          <span className="text-xs font-medium bg-yellow-500/15 text-yellow-400 px-2.5 py-1 rounded-full border border-yellow-500/20">
            Medium
          </span>
        </div>

        <p className="text-gray-400 text-sm mb-3 leading-relaxed">
          Find the contiguous subarray with the largest sum and return its sum.
          Time limit: <span className="text-white">15 minutes</span>.
        </p>

        <div className="flex gap-2 mb-4 flex-wrap">
          {['Array', 'Dynamic Programming', 'Divide & Conquer'].map(tag => (
            <span key={tag} className="text-xs text-gray-400 bg-gray-700/60 border border-gray-600/40 px-2.5 py-1 rounded-lg">
              {tag}
            </span>
          ))}
        </div>

        {/* Language Switcher */}
        <div className="flex gap-1.5 mb-3">
          {['python', 'javascript', 'java'].map(lang => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              aria-pressed={language === lang}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all duration-150 font-medium active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
                language === lang
                  ? 'bg-emerald-600 text-white'
                  : 'text-gray-400 bg-gray-700/50 hover:bg-gray-700'
              }`}
            >
              {lang.charAt(0).toUpperCase() + lang.slice(1)}
            </button>
          ))}
        </div>

        {/* Code Block with Scrolling Glow Animation */}
        <div className="relative overflow-hidden bg-gray-900/80 border border-gray-700/50 rounded-xl p-4 mb-4 font-mono text-xs leading-relaxed">
          <motion.div 
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="absolute left-0 right-0 h-12 bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent pointer-events-none"
          />
          <pre className="relative z-10 text-gray-300 whitespace-pre overflow-x-auto">{snippets[language]}</pre>
        </div>
      </div>

      <div className="flex gap-2">
        <Link
          to="/battle"
          className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:scale-[0.97] hover:shadow-[0_0_22px_rgba(99,102,241,0.2)] text-white text-sm font-medium py-2.5 rounded-xl transition-all duration-200"
        >
          <Play size={15} /> Solve Challenge
        </Link>
        <Link
          to="/problems"
          className="flex items-center justify-center gap-1.5 border border-gray-700 hover:border-emerald-300/40 active:scale-[0.97] text-gray-300 text-sm px-4 py-2.5 rounded-xl transition-all duration-200"
        >
          Browse All
        </Link>
      </div>
    </div>
  );
}

// ─── Leaderboard Component ───────────────────────────────────────────────────

function Leaderboard() {
  const rankEmojis = ['🥇', '🥈', '🥉'];
  const [boardData, setBoardData] = useState(LEADERBOARD);

  useEffect(() => {
    const interval = setInterval(() => {
      setBoardData(prev => {
        const next = [...prev];
        const temp = next[2];
        next[2] = next[3];
        next[3] = temp;
        return next;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 h-full relative z-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs font-medium text-yellow-400 uppercase tracking-wider mb-1">Global Rankings</p>
          <h3 className="text-white font-semibold">Today's Leaderboard</h3>
        </div>
        <Link to="/leaderboard" className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
          Full board <ChevronRight size={12} />
        </Link>
      </div>

      <div className="space-y-1 relative">
        <AnimatePresence mode="popLayout">
          {boardData.map((player, index) => (
            <motion.div
              layout
              key={player.name}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-gray-700/30 transition-colors duration-150 cursor-pointer"
            >
              <span className="text-base w-6 text-center shrink-0">
                {rankEmojis[index] || <span className="text-xs text-gray-500">{index + 1}</span>}
              </span>

              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0"
                style={{ backgroundColor: player.color }}
              >
                {player.initials}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{player.name} {player.country}</p>
                <p className="text-xs text-gray-400">{player.lang} · <span className="tabular-nums">{player.wins}</span> wins</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {player.streak >= 7 && (
                  <span className="text-xs tabular-nums bg-orange-500/15 text-orange-400 px-1.5 py-0.5 rounded-full border border-orange-500/20 flex items-center gap-0.5">
                    <Flame size={10} /> {player.streak}
                  </span>
                )}
                <span className="min-w-[4.5rem] text-right font-mono text-sm font-semibold tabular-nums text-emerald-400">{player.elo.toLocaleString()}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Activity Feed Component ─────────────────────────────────────────────────

function ActivityFeed() {
  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 h-full relative z-10">
      <p className="text-xs font-medium text-blue-400 uppercase tracking-wider mb-4">Your Activity</p>

      <div className="space-y-0">
        {ACTIVITY_FEED.map((item, i) => (
          <div key={i} className="flex gap-3 py-3 border-b border-gray-700/40 last:border-0">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
              <item.icon size={15} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-300 leading-snug">{item.text}</p>
              <p className="text-xs tabular-nums text-gray-500 mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Testimonials Component ───────────────────────────────────────────────────

function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gray-800/30 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-3">
            Loved by{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Developers
            </span>
          </h2>
          <p className="text-gray-400">Real results from real developers in our community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="testimonial-card bg-gray-800/60 border border-gray-700/50 rounded-2xl p-6 hover:-translate-y-0.5 hover:border-emerald-300/30 transition-all duration-200"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-emerald-200/90">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                {['Career preparation', 'Consistent practice', 'Code quality'][i]}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-5">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ─── Accessible, container-bound cyber puppet cursor ─────────────────────────
function PuppetFollower({ containerRef }) {
  const puppetRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const puppet = puppetRef.current;
    if (!container || !puppet) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frameId = 0;
    let active = false;
    let inView = true;
    let pageVisible = !document.hidden;
    let initialized = false;

    const stop = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const render = () => {
      if (!active || !inView || !pageVisible) {
        stop();
        return;
      }

      current.x += (target.x - current.x) * 0.115;
      current.y += (target.y - current.y) * 0.115;
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      puppet.style.transform = `translate3d(${current.x - 18}px, ${current.y - 18}px, 0) rotate(${angle}deg)`;
      puppet.style.opacity = '1';

      if (Math.abs(dx) + Math.abs(dy) > 0.15) {
        frameId = requestAnimationFrame(render);
      } else {
        frameId = 0;
      }
    };

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const bounds = container.getBoundingClientRect();
      target.x = Math.max(20, Math.min(bounds.width - 20, event.clientX - bounds.left));
      target.y = Math.max(20, Math.min(bounds.height - 20, event.clientY - bounds.top));

      if (!initialized) {
        current.x = target.x;
        current.y = target.y;
        initialized = true;
      }
      active = true;
      if (!frameId && inView && pageVisible) frameId = requestAnimationFrame(render);
    };

    const onPointerLeave = () => {
      active = false;
      stop();
      puppet.style.opacity = '0';
    };

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      if (!pageVisible) stop();
      else if (active && inView && !frameId) frameId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) stop();
      else if (active && pageVisible && !frameId) frameId = requestAnimationFrame(render);
    }, { threshold: 0.05 });

    observer.observe(container);
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      observer.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [containerRef]);

  return (
    <div
      ref={puppetRef}
      aria-hidden="true"
      className="cc-puppet pointer-events-none absolute left-0 top-0 z-20 h-9 w-9 opacity-0"
    >
      <span className="cc-puppet-tail cc-puppet-tail-one" />
      <span className="cc-puppet-tail cc-puppet-tail-two" />
      <span className="cc-puppet-orbit" />
      <span className="cc-puppet-core">
        <span className="cc-puppet-eye" />
      </span>
    </div>
  );
}

// ─── Main HomePage ────────────────────────────────────────────────────────────

const HomePage = () => {
  const heroRef = useRef(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-gray-900 text-slate-100 overflow-x-hidden relative">
      
      {/* ── BACKGROUND ANIMATIONS ── */}
      <FloatingBackground />

      {/* ── Reference-led competitive arena hero ───────────────────────── */}
      <section ref={heroRef} className="relative isolate overflow-hidden bg-[#080d13] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:pb-20">
        <PuppetFollower containerRef={heroRef} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.045) 1px, transparent 1px)', backgroundSize: '52px 52px', maskImage: 'radial-gradient(ellipse 76% 65% at 52% 42%, #000 10%, transparent 88%)' }} />
          <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-emerald-400/[0.09] blur-[130px]" />
          <div className="absolute right-[8%] top-20 h-[30rem] w-[30rem] rounded-full bg-teal-500/[0.10] blur-[140px]" />
          <div className="absolute bottom-0 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-teal-500/[0.06] blur-[130px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_.98fr] lg:gap-10">
            <div className="max-w-2xl">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[.16em] text-emerald-200 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.9)]" />
                THE COMPETITIVE CODING ARENA
                <span className="mx-1 h-3 w-px bg-emerald-200/20" />
                <span className="text-slate-400">BUILT FOR THE NEXT MOVE</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .58, delay: .06 }} className="max-w-xl text-[clamp(3.25rem,7.2vw,5.6rem)] font-extrabold leading-[.99] tracking-[-.055em] text-white">
                Build. Battle.
                <span className="block text-white">Improve<span className="text-emerald-300">.</span></span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .14 }} className="mt-6 max-w-xl text-base leading-7 text-slate-300/75 sm:text-lg sm:leading-8">
                Challenge rivals in real-time 1v1 algorithmic battles and elevate your coding with AI Socratic coaching.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .22 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/arena" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-200/30 bg-gradient-to-r from-emerald-400 to-teal-300 px-6 py-3 text-sm font-bold text-[#062019] shadow-[0_10px_35px_rgba(16,185,129,.22)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_14px_42px_rgba(16,185,129,.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                  <ArrowRight size={17} className="-rotate-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  Find Ranked Match
                </Link>
                <a href="#features" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.055] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition hover:border-emerald-200/40 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                  <Play size={15} /> Explore the platform
                </a>
              </motion.div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Skill-based matchmaking</span>
                <span className="inline-flex items-center gap-2"><Shield size={13} className="text-emerald-200" /> Fair-play focused</span>
                <span className="inline-flex items-center gap-2"><Sparkles size={13} className="text-emerald-200" /> AI-guided learning</span>
              </div>
            </div>

            <motion.div initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .7, delay: .18 }} className="relative mx-auto w-full max-w-[570px]">
              <div aria-hidden="true" className="absolute -inset-7 rounded-[2.5rem] bg-gradient-to-br from-emerald-400/15 via-teal-400/[0.08] to-teal-300/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[1.4rem] border border-white/[0.14] bg-[#111923]/90 shadow-[0_32px_100px_rgba(0,0,0,.55),0_0_60px_rgba(16,185,129,.09)] backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/[0.09] bg-white/[0.035] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-rose-400"/><span className="h-2 w-2 rounded-full bg-amber-300"/><span className="h-2 w-2 rounded-full bg-emerald-300"/><span className="ml-2 font-mono text-[10px] tracking-[.13em] text-slate-400">ARENA / MATCH_PREVIEW</span></div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1 font-mono text-[9px] tracking-wider text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/> DEMO</span>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between"><div><p className="font-mono text-[9px] tracking-[.18em] text-emerald-200/75">LIVE 1V1 MATCH PREVIEW</p><h2 className="mt-1 text-base font-semibold text-white">Head-to-head challenge</h2></div><span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-slate-400">ROUND 01</span></div>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] p-2.5">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-emerald-200/30 bg-gradient-to-br from-emerald-300/25 to-teal-400/10 font-mono text-[10px] font-bold text-emerald-100">YOU</div>
                      <div className="min-w-0"><p className="truncate text-xs font-semibold text-white">Your side</p><p className="font-mono text-[9px] text-slate-400">ELO 1,850</p></div>
                    </div>
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.06] font-mono text-[10px] font-bold text-slate-300">VS</span>
                    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] p-2.5">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-teal-200/25 bg-gradient-to-br from-teal-300/20 to-blue-400/10 font-mono text-[10px] font-bold text-teal-100">OPP</div>
                      <div className="min-w-0"><p className="truncate text-xs font-semibold text-white">Rival</p><p className="font-mono text-[9px] text-slate-400">ELO 1,820</p></div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[{label:'YOUR PROGRESS',time:'04:12',width:'68%'},{label:'RIVAL PROGRESS',time:'04:08',width:'54%'}].map((item)=><div key={item.label} className="min-w-0"><div className="mb-2 flex items-center justify-between gap-2"><span className="truncate font-mono text-[9px] tracking-wider text-slate-400">{item.label}</span><span className="shrink-0 font-mono text-[10px] tabular-nums text-emerald-200">{item.time}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 shadow-[0_0_14px_rgba(52,211,153,.45)]" style={{width:item.width}}/></div></div>)}
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#0a111a]">
                      <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2"><span className="font-mono text-[9px] text-slate-400">solution.cpp</span><span className="font-mono text-[9px] text-emerald-200">C++20</span></div>
                      <div className="space-y-1 p-3 font-mono text-[9px] leading-[1.7] text-slate-300"><p><span className="text-slate-600">01</span> <span className="text-emerald-300">int</span> <span className="text-emerald-200">solve</span>() {'{'}</p><p><span className="text-slate-600">02</span> &nbsp; <span className="text-emerald-300">auto</span> best = 0;</p><p><span className="text-slate-600">03</span> &nbsp; <span className="text-teal-200">optimize</span>(best);</p><p><span className="text-slate-600">04</span> &nbsp; <span className="text-emerald-300">return</span> best;</p><p><span className="text-slate-600">05</span> {'}'}</p></div>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#0a111a]">
                      <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2"><span className="font-mono text-[9px] text-slate-400">coach.signal</span><span className="font-mono text-[9px] text-teal-200">SOCRATIC AI</span></div>
                      <div className="p-3"><div className="mb-2 flex items-center gap-2 text-[10px] font-semibold text-emerald-100"><Sparkles size={12}/> Think in constraints</div><p className="text-[10px] leading-5 text-slate-400">Can you reduce repeated work by tracking the best candidate so far?</p><div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/> COACH READY</div></div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-white/[0.025] px-4 py-3 font-mono text-[9px] tracking-wider text-slate-500 sm:px-5"><span>SYNC ENGINE / CONNECTED</span><span className="text-emerald-200/80">BUILD · BATTLE · IMPROVE</span></div>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { icon: Swords, title: 'Real-Time 1v1 Battles', text: 'Rapid head-to-head competitive coding to go head-to-head with every challenge.', tone: 'text-emerald-200 bg-emerald-300/10 border-emerald-200/20' },
              { icon: Sparkles, title: 'AI Socratic Coach', text: 'Real-time Socratic feedback and hints to help you reason your way forward.', tone: 'text-teal-200 bg-teal-300/10 border-teal-200/20' },
              { icon: Trophy, title: 'ELO Leaderboard & Judge0 Sandbox', text: 'Skill-based rankings and instant code execution in a focused arena.', tone: 'text-teal-200 bg-teal-300/10 border-teal-200/20' }
            ].map(({icon:Icon,title,text,tone},index)=><motion.div key={title} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.45,delay:.3+index*.08}} className="group flex min-h-[116px] items-center gap-4 rounded-2xl border border-white/[0.12] bg-white/[0.055] p-4 shadow-[inset_0_1px_rgba(255,255,255,.035)] backdrop-blur-lg transition duration-200 hover:-translate-y-1 hover:border-emerald-200/25 hover:bg-white/[0.075] sm:p-5">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border ${tone}`}><Icon size={22}/></span>
                <span className="min-w-0"><strong className="block text-sm font-semibold leading-snug text-white sm:text-base">{title}</strong><span className="mt-1.5 block text-xs leading-5 text-slate-400">{text}</span></span>
              </motion.div>)}
          </div>
        </div>
      </section>

      <ProductShowcase />

      {/* ── Features ───────────────────────────────────────────────────────── */}
      <section id="features" className="py-20 px-4 bg-gray-800/20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Everything to{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-400 bg-clip-text text-transparent">
                level up
              </span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Tools built for developers who learn by doing, not by watching.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                whileHover={{ y: -2 }}
                onPointerMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
                  event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
                }}
                className="feature-spotlight group relative overflow-hidden rounded-2xl border border-white/[0.09]
                           bg-slate-900/65 p-7 transition-[border-color,background,box-shadow] duration-200
                           hover:border-emerald-300/35 hover:bg-slate-900/90 hover:shadow-[0_12px_40px_rgba(139,92,246,0.09)]"
              >
                <div className="relative z-10 mb-5 grid h-12 w-12 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] shadow-[inset_0_1px_rgba(255,255,255,0.05)]">
                  <feature.icon className="text-emerald-200" size={21} />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live Sections: Leaderboard, Challenge, Activity ────────────────── */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-3">
              What's happening{' '}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                right now
              </span>
            </h2>
            <p className="text-gray-400">Real battles, real rankings, real problems — updated live.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <Leaderboard />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-1"
            >
              <TodaysChallenge />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <ActivityFeed />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── How It Works ───────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20 px-4 bg-gray-800/20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Up and running in{' '}
              <span className="bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
                60 seconds
              </span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              No setup, no friction. Your first battle is one click away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-px bg-gradient-to-r from-gray-700 via-emerald-500/30 to-gray-700" />

            {STEPS.map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center z-10"
              >
                <div
                  className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-xl border border-emerald-300/20 bg-slate-900/80 shadow-[0_0_28px_rgba(139,92,246,0.10)]"
                >
                  <span className="font-mono text-lg font-semibold tracking-widest text-emerald-200">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────────────── */}
      <Testimonials />

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gray-800/70 border border-gray-700/50 rounded-3xl p-12 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 via-emerald-600/10 to-pink-600/10 pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Ready for your first battle?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                Join 10,000+ developers who are already battling, improving, and landing better jobs.
                Free forever. No credit card needed.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/register"
                  className="group inline-flex items-center gap-2 px-8 py-3.5
                             bg-gradient-to-r from-emerald-600 to-emerald-600 hover:from-emerald-500 hover:to-emerald-500
                             text-white font-semibold rounded-xl transition-all duration-200 active:scale-[0.97]
                             shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.02]"
                >
                  Get started free
                  <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-8 py-3.5 border border-gray-700
                             hover:border-gray-600 text-gray-300 font-semibold rounded-xl
                             transition-all duration-200 hover:bg-gray-700/40"
                >
                  View pricing
                </Link>
              </div>
              <p className="text-xs text-gray-500 mt-5 flex items-center justify-center gap-1.5">
                <CheckCircle size={12} className="text-green-500" /> No credit card
                <span className="mx-1">·</span>
                <CheckCircle size={12} className="text-green-500" /> Free plan forever
                <span className="mx-1">·</span>
                <CheckCircle size={12} className="text-green-500" /> Cancel anytime
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-10 h-10 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl
                     flex items-center justify-center shadow-lg shadow-emerald-500/30 transition-all duration-200 hover:scale-110"
          aria-label="Scroll to top"
        >
          <ChevronUp size={18} />
        </button>
      )}
    </div>
  );
};

export default HomePage;
import { Link } from 'react-router-dom';
import {
  Code, Zap, Trophy, Users, Globe, Shield,
  ArrowRight, Play, Star, TrendingUp, Clock,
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
    color: 'from-violet-300 to-cyan-300',
  },
  {
    icon: Trophy,
    title: 'Weekly Tournaments',
    description: 'Bracket-style tournaments every Sunday. Win ELO rating, badges, and bragging rights on the global leaderboard.',
    color: 'from-violet-300 to-cyan-300',
  },
  {
    icon: Shield,
    title: 'Skill-based Matching',
    description: 'Our ELO system matches you with opponents at your exact level — never a stomp, always a challenge.',
    color: 'from-violet-300 to-cyan-300',
  },
  {
    icon: BarChart2,
    title: 'Deep Analytics',
    description: 'Track speed, accuracy, and patterns across topics. Know exactly which data structures to fix next.',
    color: 'from-violet-300 to-cyan-300',
  },
  {
    icon: Terminal,
    title: '15+ Languages',
    description: 'Python, JavaScript, Java, C++, Go, Rust and more. Switch languages mid-battle if you dare.',
    color: 'from-violet-300 to-cyan-300',
  },
  {
    icon: Zap,
    title: 'AI Code Coach',
    description: 'After every battle, AI reviews your solution — time complexity, style, edge cases — in plain English.',
    color: 'from-violet-300 to-cyan-300',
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
  { type: 'badge',  icon: Award,     color: 'text-purple-400 bg-purple-500/10', text: 'Earned badge: "Speed Demon" — solved in under 3 min', time: '2 days ago' },
];

const STATS = [
  { icon: Users,     value: '10,000+', label: 'Active Coders' },
  { icon: Trophy,    value: '50,000+', label: 'Battles Fought' },
  { icon: Code,      value: '1,200+',  label: 'Problems' },
  { icon: Globe,     value: '150+',    label: 'Countries' },
];

const STEPS = [
  { step: '01', title: 'Create your profile', description: 'Sign up, pick your languages, and set your skill level. Takes 60 seconds.', color: 'from-blue-500 to-cyan-500' },
  { step: '02', title: 'Choose a mode',       description: 'Quick battle, ranked match, daily challenge, or join a live tournament.', color: 'from-purple-500 to-pink-500' },
  { step: '03', title: 'Battle & improve',    description: 'Race to solve, earn ELO, get AI review, and watch your skills compound.', color: 'from-orange-500 to-red-500' },
];

// ─── Lightweight decorative background ───────────────────────────────────────
function FloatingBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="premium-grid absolute inset-0 opacity-60" />
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-500/10 blur-[120px]" />
      <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-violet-500/10 blur-[110px]" />
    </div>
  );
}

// ─── Live Battle Component ───────────────────────────────────────────────────

function LiveBattle() {
  const DURATION = LIVE_BATTLE_DURATION; 
  const [elapsed, setElapsed] = useState(10 * 60);
  const [p1Progress, setP1Progress] = useState(72);
  const [p2Progress, setP2Progress] = useState(58);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((previous) => Math.min(previous + 2, DURATION));

      setP1Progress(prev => Math.min(100, prev + 0.25));
      setP2Progress(prev => Math.min(100, prev + 0.35));
    }, 2000);
    return () => clearInterval(interval);
  }, [DURATION]);

  const remaining = DURATION - elapsed;
  const mins = Math.floor(remaining / 60).toString().padStart(2, '0');
  const secs = (remaining % 60).toString().padStart(2, '0');
  const isUrgent = remaining < 120;

  return (
    <div className="bg-gray-800/60 border border-gray-700/60 rounded-2xl p-5 mt-8 backdrop-blur-sm relative z-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-xs font-medium text-gray-300">Live Battle</span>
          <span className="text-xs text-gray-500 bg-gray-700/50 px-2 py-0.5 rounded-full">Two Sum — Medium</span>
        </div>
        <div className={`flex items-center gap-1.5 text-sm font-mono font-semibold ${isUrgent ? 'text-red-400' : 'text-gray-300'}`}>
          <Clock size={14} />
          {mins}:{secs}
        </div>
      </div>

      {/* Players */}
      <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-center mb-4">
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold">AK</div>
          <div className="text-center">
            <p className="text-sm text-white font-medium">Aditya K.</p>
            <p className="text-xs text-gray-400">Python 🇮🇳 • ELO 1840</p>
          </div>
        </div>

        <div className="text-xs text-gray-500 font-semibold bg-gray-700/60 border border-gray-600/40 px-2 py-1 rounded-lg">VS</div>

        <div className="flex flex-col items-center gap-1.5">
          <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white text-sm font-semibold">SM</div>
          <div className="text-center">
            <p className="text-sm text-white font-medium">Sara M.</p>
            <p className="text-xs text-gray-400">JavaScript 🇩🇪 • ELO 1820</p>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 w-16 shrink-0">Aditya K.</span>
          <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-[2000ms] ease-out"
              style={{ width: `${Math.round(p1Progress)}%` }}
            />
          </div>
          <span className="text-xs text-white font-medium w-8 text-right">{Math.round(p1Progress)}%</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 w-16 shrink-0">Sara M.</span>
          <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-500 rounded-full transition-all duration-[2000ms] ease-out"
              style={{ width: `${Math.round(p2Progress)}%` }}
            />
          </div>
          <span className="text-xs text-white font-medium w-8 text-right">{Math.round(p2Progress)}%</span>
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-3 text-center">1,847 watching live</p>
    </div>
  );
}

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
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all duration-150 font-medium active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 ${
                language === lang
                  ? 'bg-indigo-600 text-white'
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
            className="absolute left-0 right-0 h-12 bg-gradient-to-b from-transparent via-indigo-500/10 to-transparent pointer-events-none"
          />
          <pre className="relative z-10 text-gray-300 whitespace-pre overflow-x-auto">{snippets[language]}</pre>
        </div>
      </div>

      <div className="flex gap-2">
        <Link
          to="/battle"
          className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.97] hover:shadow-[0_0_22px_rgba(99,102,241,0.2)] text-white text-sm font-medium py-2.5 rounded-xl transition-all duration-200"
        >
          <Play size={15} /> Solve Challenge
        </Link>
        <Link
          to="/problems"
          className="flex items-center justify-center gap-1.5 border border-gray-700 hover:border-violet-300/40 active:scale-[0.97] text-gray-300 text-sm px-4 py-2.5 rounded-xl transition-all duration-200"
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
        <Link to="/leaderboard" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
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
                <p className="text-xs text-gray-400">{player.lang} · {player.wins} wins</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {player.streak >= 7 && (
                  <span className="text-xs bg-orange-500/15 text-orange-400 px-1.5 py-0.5 rounded-full border border-orange-500/20 flex items-center gap-0.5">
                    <Flame size={10} /> {player.streak}
                  </span>
                )}
                <span className="text-sm font-semibold text-indigo-400">{player.elo.toLocaleString()}</span>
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
              <p className="text-xs text-gray-500 mt-0.5">{item.time}</p>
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
              className="testimonial-card bg-gray-800/60 border border-gray-700/50 rounded-2xl p-6 hover:-translate-y-0.5 hover:border-violet-300/30 transition-all duration-200"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-violet-200/90">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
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

const LIVE_BATTLE_DURATION = 15 * 60;

const HomePage = () => {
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

      {/* ── Premium synthwave hero ─────────────────────────────────────────── */}
      <section ref={heroRef} className="cc-hero relative isolate overflow-hidden px-4 pb-20 pt-28 sm:pt-32 lg:pb-24">\n        <PuppetFollower containerRef={heroRef} />
        <div className="cc-hero-grid" aria-hidden="true" />
        <div className="cc-hero-glow" aria-hidden="true" />
        <div className="cc-hero-architecture cc-hero-architecture-left" aria-hidden="true">
          <span className="cc-coordinate">X 04.821 / Y 09.144</span>
          <span className="cc-wireframe cc-wireframe-cube" />
          <span className="cc-bracket cc-bracket-left">&#123;</span>
          <span className="cc-coordinate cc-coordinate-bottom">SYS.NODE // 001</span>
        </div>
        <div className="cc-hero-architecture cc-hero-architecture-right" aria-hidden="true">
          <span className="cc-coordinate">ARENA.RUNTIME / ACTIVE</span>
          <span className="cc-wireframe cc-wireframe-orbit" />
          <span className="cc-bracket cc-bracket-right">&#125;</span>
          <span className="cc-coordinate cc-coordinate-bottom">LATENCY 12ms</span>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="cc-hero-eyebrow mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2"
            >
              <span className="cc-status-dot" />
              <span>THE COMPETITIVE CODING ARENA</span>
              <span className="cc-eyebrow-divider" />
              <span className="text-violet-200/80">BUILT FOR THE NEXT MOVE</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="cc-hero-title mx-auto mb-6 max-w-5xl text-5xl font-extrabold tracking-[-0.055em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
            >
              Think faster.
              <br className="hidden sm:block" />
              <span className="cc-hero-gradient">Code sharper.</span>
              <br className="hidden sm:block" />
              Compete beyond.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mx-auto mb-9 max-w-2xl text-base leading-8 text-slate-300/70 sm:text-lg"
            >
              A real-time arena for developers who want to sharpen their problem-solving,
              challenge their limits, and prove their skills one battle at a time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mb-14 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link
                to="/register"
                className="cc-hero-primary group inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-white transition-transform active:scale-[0.97] sm:w-auto"
              >
                Enter the arena
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#features"
                className="cc-hero-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-slate-200 sm:w-auto"
              >
                Explore the platform
                <ChevronRight size={17} />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.38 }}
            className="cc-hero-console mx-auto max-w-5xl"
          >
            <div className="cc-console-topbar flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="cc-window-dot cc-window-dot-red" />
                <span className="cc-window-dot cc-window-dot-amber" />
                <span className="cc-window-dot cc-window-dot-green" />
                <span className="ml-3 hidden font-mono text-[10px] tracking-[0.18em] text-slate-400 sm:inline">CODECOLLAB / MATCH_SESSION</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-violet-200/80">
                <span className="cc-status-dot" /> SYSTEM READY
              </div>
            </div>
            <div className="grid gap-0 md:grid-cols-[1.1fr_.9fr]">
              <div className="cc-console-code p-5 sm:p-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">solution.cpp</span>
                  <span className="rounded-md border border-violet-400/20 bg-violet-400/10 px-2 py-1 font-mono text-[10px] text-violet-200">C++20</span>
                </div>
                <div className="space-y-2 overflow-hidden font-mono text-xs leading-relaxed sm:text-sm">
                  <p><span className="text-violet-300">01</span><span className="ml-5 text-fuchsia-300">#include</span> <span className="text-emerald-200">&lt;bits/stdc++.h&gt;</span></p>
                  <p><span className="text-violet-300">02</span><span className="ml-5 text-slate-500">// every millisecond counts</span></p>
                  <p><span className="text-violet-300">03</span><span className="ml-5 text-sky-300">int</span> <span className="text-amber-200">main</span><span className="text-slate-300">() &#123;</span></p>
                  <p><span className="text-violet-300">04</span><span className="ml-10 text-sky-300">ios</span><span className="text-slate-300">::</span><span className="text-amber-200">sync_with_stdio</span><span className="text-slate-300">(</span><span className="text-fuchsia-200">false</span><span className="text-slate-300">);</span></p>
                  <p><span className="text-violet-300">05</span><span className="ml-10 text-sky-300">cin</span><span className="text-slate-300">.</span><span className="text-amber-200">tie</span><span className="text-slate-300">(</span><span className="text-fuchsia-200">nullptr</span><span className="text-slate-300">);</span></p>
                  <p><span className="text-violet-300">06</span><span className="ml-10 text-emerald-200">solve</span><span className="text-slate-300">();</span></p>
                  <p><span className="text-violet-300">07</span><span className="ml-5 text-slate-300">&#125;</span></p>
                </div>
                <div className="mt-7 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.8)]" />
                  <span className="font-mono text-[10px] tracking-wider text-emerald-200/80">EDITOR CONNECTED</span>
                  <span className="ml-auto font-mono text-[10px] text-slate-500">UTF-8 · LF</span>
                </div>
              </div>
              <div className="cc-console-match p-5 sm:p-7">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400">LIVE MATCH PREVIEW</span>
                  <span className="rounded-full border border-rose-400/20 bg-rose-400/10 px-2.5 py-1 font-mono text-[9px] tracking-wider text-rose-200"><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-rose-400" /> LIVE</span>
                </div>
                <div className="mb-7 flex items-center justify-between">
                  <div className="text-center">
                    <div className="cc-player-avatar">YOU</div>
                    <p className="mt-2 text-xs font-semibold text-white">Your side</p>
                    <p className="font-mono text-[10px] text-slate-500">READY</p>
                  </div>
                  <div className="cc-versus">VS</div>
                  <div className="text-center">
                    <div className="cc-player-avatar cc-player-avatar-alt">OPP</div>
                    <p className="mt-2 text-xs font-semibold text-white">Opponent</p>
                    <p className="font-mono text-[10px] text-slate-500">READY</p>
                  </div>
                </div>
                <div className="cc-match-track mb-3"><span /></div>
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>PROBLEM: ARRAY / 02</span><span>RANKED QUEUE</span>
                </div>
                <div className="mt-7 grid grid-cols-3 gap-2">
                  <div className="cc-mini-stat"><strong>01</strong><span>HEAD TO HEAD</span></div>
                  <div className="cc-mini-stat"><strong>LIVE</strong><span>SYNC ENGINE</span></div>
                  <div className="cc-mini-stat"><strong>∞</strong><span>SKILL CEILING</span></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <ProductShowcase />

      {/* ── Features ───────────────────────────────────────────────────────── */}
      <section id="features" className="py-20 px-4 bg-gray-800/20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Everything to{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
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
                           hover:border-violet-300/35 hover:bg-slate-900/90 hover:shadow-[0_12px_40px_rgba(139,92,246,0.09)]"
              >
                <div className="relative z-10 mb-5 grid h-12 w-12 place-items-center rounded-xl border border-violet-300/15 bg-violet-300/[0.07] shadow-[inset_0_1px_rgba(255,255,255,0.05)]">
                  <feature.icon className="text-violet-200" size={21} />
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
              <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                60 seconds
              </span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              No setup, no friction. Your first battle is one click away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-px bg-gradient-to-r from-gray-700 via-indigo-500/30 to-gray-700" />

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
                  className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-xl border border-violet-300/20 bg-slate-900/80 shadow-[0_0_28px_rgba(139,92,246,0.10)]"
                >
                  <span className="font-mono text-lg font-semibold tracking-widest text-violet-200">{item.step}</span>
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
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-purple-600/10 to-pink-600/10 pointer-events-none" />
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
                             bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500
                             text-white font-semibold rounded-xl transition-all duration-200 active:scale-[0.97]
                             shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02]"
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
          className="fixed bottom-6 right-6 z-50 w-10 h-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl
                     flex items-center justify-center shadow-lg shadow-indigo-500/30 transition-all duration-200 hover:scale-110"
          aria-label="Scroll to top"
        >
          <ChevronUp size={18} />
        </button>
      )}
    </div>
  );
};

export default HomePage;
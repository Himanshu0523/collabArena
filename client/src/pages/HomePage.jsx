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
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Trophy,
    title: 'Weekly Tournaments',
    description: 'Bracket-style tournaments every Sunday. Win ELO rating, badges, and bragging rights on the global leaderboard.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Shield,
    title: 'Skill-based Matching',
    description: 'Our ELO system matches you with opponents at your exact level — never a stomp, always a challenge.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: BarChart2,
    title: 'Deep Analytics',
    description: 'Track speed, accuracy, and patterns across topics. Know exactly which data structures to fix next.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Terminal,
    title: '15+ Languages',
    description: 'Python, JavaScript, Java, C++, Go, Rust and more. Switch languages mid-battle if you dare.',
    color: 'from-red-500 to-pink-500',
  },
  {
    icon: Zap,
    title: 'AI Code Coach',
    description: 'After every battle, AI reviews your solution — time complexity, style, edge cases — in plain English.',
    color: 'from-indigo-500 to-purple-500',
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

// ─── UPGRADED: High-End Fluid Floating Background ─────────────────────────────
function FloatingBackground() {
  const [tokens, setTokens] = useState([]);
  const [matrixStreams, setMatrixStreams] = useState([]);

  useEffect(() => {
    // 1. Core Floating Logical Tokens
    const codeSymbols = [
      '{ ... }', '</>', '=>', '[ i ]', '&&', '++', '!=', 'const', 'await', 
      'fn()', 'import', 'ptr*', '0x7FFF', '::', 'nil', '->'
    ];

    const themeColors = [
      'text-indigo-500/15 drop-shadow-[0_0_20px_rgba(79,70,229,0.25)]',
      'text-purple-500/15 drop-shadow-[0_0_20px_rgba(147,51,234,0.25)]',
      'text-pink-500/10 drop-shadow-[0_0_20px_rgba(236,72,153,0.15)]',
      'text-cyan-500/20 drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]',
      'text-blue-500/15 drop-shadow-[0_0_20px_rgba(59,130,246,0.2)]',
      'text-emerald-500/15 drop-shadow-[0_0_20px_rgba(16,185,129,0.25)]'
    ];

    const cols = 5; // Higher frequency grid layout
    const rows = 3; 
    const newTokens = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cellLeft = (c / cols) * 100; 
        const cellTop = (r / rows) * 100;

        const innerOffsetX = 4 + Math.random() * 12; 
        const innerOffsetY = 4 + Math.random() * 16;
        
        const symbol = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
        
        // Multi-layered depth layers (Foreground crisp vs background macroblur)
        const depthRandom = Math.random();
        let fontSize = Math.floor(Math.random() * 10) + 16; 
        let blurClass = 'blur-[1.5px]';
        let baseOpacity = 0.15;
        
        if (depthRandom > 0.7) { // Midground layer
          fontSize = Math.floor(Math.random() * 10) + 26;
          blurClass = 'blur-[0.5px]';
          baseOpacity = 0.35;
        } else if (depthRandom > 0.9) { // Foreground sharp layer
          fontSize = Math.floor(Math.random() * 12) + 38;
          blurClass = 'blur-none';
          baseOpacity = 0.55;
        }

        const maxDrift = 50; 

        newTokens.push({
          symbol,
          fontSize,
          blurClass,
          left: `calc(${cellLeft}% + ${innerOffsetX}%)`,
          top: `calc(${cellTop}% + ${innerOffsetY}%)`,
          delay: Math.random() * -15, 
          duration: Math.floor(Math.random() * 20) + 30, // Unhurried slow liquid tracking
          color: themeColors[(r * cols + c) % themeColors.length],
          xTrajectory: [0, Math.random() * maxDrift - maxDrift / 2, Math.random() * maxDrift - maxDrift / 2, 0],
          yTrajectory: [0, Math.random() * maxDrift - maxDrift / 2, Math.random() * maxDrift - maxDrift / 2, 0],
          opacityTrajectory: [baseOpacity, baseOpacity * 1.8, baseOpacity * 0.7, baseOpacity],
          flickerDelay: Math.random() * 5
        });
      }
    }
    setTokens(newTokens);

    // 2. Matrix Executable Vertical Background Streams
    const matrixFragments = [
    '0x4000: MOV AX, 0x0100',
    'segment .text',
    'call query_tree(root)',
    'mov ecx, offset buffer',
    'lea rsi, [rdi + 16]',
    'cmp rax, rsi',
    'je handle_cycle',
    '0xFFFF: RETN',
    '8086_IRQ_handler:'
];

    const streams = Array.from({ length: 6 }).map((_, i) => ({
      text: matrixFragments[Math.floor(Math.random() * matrixFragments.length)],
      left: `${10 + (i * 16) + (Math.random() * 5)}%`,
      top: `${15 + (Math.random() * 60)}%`,
      duration: 8 + Math.random() * 6,
      delay: Math.random() * -5,
      color: Math.random() > 0.5 ? 'text-indigo-500/5' : 'text-cyan-500/5'
    }));
    setMatrixStreams(streams);

  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none font-mono">
      
      {/* Dynamic Digital Rain Streams */}
      {matrixStreams.map((stream, idx) => (
        <motion.div
          key={`stream-${idx}`}
          className={`absolute text-[11px] whitespace-nowrap tracking-mono font-medium ${stream.color}`}
          style={{ left: stream.left, top: stream.top }}
          animate={{
            y: [-40, 120],
            opacity: [0, 0.7, 0.7, 0]
          }}
          transition={{
            duration: stream.duration,
            repeat: Infinity,
            delay: stream.delay,
            ease: "linear"
          }}
        >
          {stream.text}
        </motion.div>
      ))}

      {/* Primary Floating Multilayer Tokens */}
      {tokens.map((token, idx) => (
        <motion.div
          key={`token-${idx}`}
          className={`absolute font-bold tracking-wider ${token.color} ${token.blurClass}`}
          style={{
            fontSize: token.fontSize,
            top: token.top,
            left: token.left,
          }}
          animate={{
            x: token.xTrajectory,
            y: token.yTrajectory,
            opacity: token.opacityTrajectory,
            rotate: [0, -25, 25, 0],
          }}
          transition={{
            duration: token.duration,
            repeat: Infinity,
            delay: token.delay,
            ease: "easeInOut",
          }}
        >
          {/* Internal Character Compilation Micro-Flicker Effect */}
          <motion.span
            animate={{ opacity: [1, 0.8, 1, 0.4, 1, 1] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: token.flickerDelay,
              times: [0, 0.05, 0.06, 0.07, 0.09, 1]
            }}
          >
            {token.symbol}
          </motion.span>
        </motion.div>
      ))}
    </div>
  ); 
}

// ─── Live Battle Component ───────────────────────────────────────────────────

function LiveBattle() {
  const DURATION = 15 * 60; 
  const startRef = useRef(Date.now() - 10 * 60 * 1000); 
  const [elapsed, setElapsed] = useState(10 * 60);
  const [p1Progress, setP1Progress] = useState(72);
  const [p2Progress, setP2Progress] = useState(58);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const e = Math.floor((now - startRef.current) / 1000);
      setElapsed(Math.min(e, DURATION));

      setP1Progress(prev => Math.min(100, prev + (Math.random() > 0.7 ? Math.random() * 1.5 : 0)));
      setP2Progress(prev => Math.min(100, prev + (Math.random() > 0.65 ? Math.random() * 2 : 0)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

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
              className={`text-xs px-3 py-1.5 rounded-lg transition-all duration-150 font-medium ${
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
          className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium py-2.5 rounded-xl transition-colors duration-200"
        >
          <Play size={15} /> Solve Challenge
        </Link>
        <Link
          to="/problems"
          className="flex items-center justify-center gap-1.5 border border-gray-700 hover:border-gray-600 text-gray-300 text-sm px-4 py-2.5 rounded-xl transition-colors duration-200"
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
              className="bg-gray-800/60 border border-gray-700/50 rounded-2xl p-6 hover:border-gray-600/60 transition-all duration-300"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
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

// ─── Main HomePage ────────────────────────────────────────────────────────────

const HomePage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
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

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="relative pt-28 pb-16 px-4 overflow-hidden z-10">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-600 rounded-full opacity-10 blur-3xl" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 bg-purple-600 rounded-full opacity-10 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-pink-600 rounded-full opacity-8 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge Reveal */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-7"
            >
              <Zap size={13} className="text-indigo-400" />
              <span className="text-xs text-indigo-300 font-medium">New: AI Code Coach — free for all users</span>
            </motion.div>

            {/* Heading Staggered Reveal */}
            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-[1.1] tracking-tight"
            >
              Battle your way to{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                coding mastery
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-400 mb-9 max-w-2xl mx-auto leading-relaxed"
            >
              Compete in real-time 1v1 battles, climb the global leaderboard, and level up
              through doing — not watching. Join 10,000+ developers who practice daily on CodeCollab Arena.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14"
            >
              <Link
                to="/register"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5
                           bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500
                           text-white font-semibold rounded-xl transition-all duration-200
                           shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02]"
              >
                Start battling — it's free
                <Play size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/demo"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5
                           border border-gray-700 hover:border-gray-600 text-gray-300 font-semibold
                           rounded-xl transition-all duration-200 hover:bg-gray-800/60"
              >
                Watch 2-min demo
                <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 + (i * 0.05) }}
                  className="bg-gray-800/50 border border-gray-700/50 rounded-xl py-4 px-3 text-center
                             hover:border-gray-600/60 transition-all duration-200"
                >
                  <stat.icon className="text-indigo-400 mx-auto mb-2" size={20} />
                  <div className="text-xl font-bold text-white mb-0.5">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Live Battle Smooth Reveal */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, type: "spring", stiffness: 100 }}
            className="max-w-2xl mx-auto"
          >
            <LiveBattle />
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
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.02, rotateX: 1.5, rotateY: -1.5 }}
                className="group bg-gray-800/50 border border-gray-700/50 rounded-2xl p-7
                           hover:border-indigo-500/50 hover:bg-gray-800/80 transition-all duration-300
                           hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer perspective-[1000px]"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center
                              justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md`}
                >
                  <feature.icon className="text-white" size={22} />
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
                  className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center
                              justify-center mx-auto mb-6 shadow-lg`}
                >
                  <span className="text-2xl font-bold text-white">{item.step}</span>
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
                             text-white font-semibold rounded-xl transition-all duration-200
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
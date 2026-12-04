import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  Code, Swords, Trophy, Users, Shield, 
  Terminal, Star, ArrowRight, Play, TrendingUp,
  ChevronRight, Sparkles, Target, Crown, Medal
} from 'lucide-react';
import { useState, useEffect } from 'react';

const LandingPage = () => {
  const { isAuthenticated } = useSelector(state => state.auth);
  const [topPlayers, setTopPlayers] = useState([]);
  const [liveBattles, setLiveBattles] = useState(0);

  useEffect(() => {
    let isActive = true;

    const loadLiveStats = async () => {
      try {
        const [playersRes, battlesRes] = await Promise.all([
          fetch('/api/leaderboard/top?limit=3'),
          fetch('/api/battles/live-count')
        ]);

        if (!playersRes.ok || !battlesRes.ok) {
          throw new Error('Live stats request failed');
        }

        const [players, battles] = await Promise.all([
          playersRes.json(),
          battlesRes.json()
        ]);

        if (isActive) {
          setTopPlayers(Array.isArray(players) ? players.slice(0, 3) : []);
          setLiveBattles(Number(battles.count) || 0);
        }
      } catch {
        if (isActive) {
          setTopPlayers([]);
          setLiveBattles(0);
        }
      }
    };

    loadLiveStats();
    return () => {
      isActive = false;
    };
  }, []);

  const features = [
    {
      icon: <Swords className="w-6 h-6" />,
      title: 'Live 1v1 Battles',
      description: 'Face off against developers worldwide in real-time coding duels with matchmaking based on skill level.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: 'Tournaments',
      description: 'Compete in daily, weekly, and seasonal tournaments with prize pools up to $10,000.',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10'
    },
    {
      icon: <Terminal className="w-6 h-6" />,
      title: 'Code Playground',
      description: 'Practice with our interactive IDE supporting 15+ programming languages with real-time execution.',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Skill Tracking',
      description: 'Detailed analytics, performance graphs, and personalized improvement recommendations.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community',
      description: 'Join a thriving community of 100,000+ developers. Share solutions, learn together.',
      color: 'from-red-500 to-rose-500',
      bgColor: 'bg-red-500/10'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Anti-Cheat',
      description: 'Advanced plagiarism detection and fair play monitoring ensures a level playing field.',
      color: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-indigo-500/10'
    }
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '0',
      features: ['10 battles/day', 'Basic problems', 'Public leaderboard', 'Standard support'],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Pro',
      price: '12',
      features: ['Unlimited battles', 'All problems', 'Advanced analytics', 'Priority support', 'Custom themes'],
      cta: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Team',
      price: '29',
      features: ['Everything in Pro', 'Team battles', 'Custom tournaments', 'Admin dashboard', 'API access'],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                <Code className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">CodeBattle</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#stats" className="text-gray-300 hover:text-white transition-colors">Stats</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
              <a href="#community" className="text-gray-300 hover:text-white transition-colors">Community</a>
            </div>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <Link to="/dashboard" className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 
                                                text-white rounded-xl font-medium hover:shadow-lg 
                                                hover:shadow-purple-500/25 transition-all">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="text-gray-300 hover:text-white transition-colors font-medium">
                    Sign In
                  </Link>
                  <Link to="/register" className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 
                                                  text-white rounded-xl font-medium hover:shadow-lg 
                                                  hover:shadow-purple-500/25 transition-all">
                    Start Free
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-500"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 
                          rounded-full text-blue-400 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              <span>Season 5 is LIVE! $25,000 Prize Pool</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
              Master Code.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                Battle Developers.
              </span>
              <br />
              Win Glory.
            </h1>

            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              The ultimate competitive coding platform. Challenge developers worldwide, 
              climb global leaderboards, and win real prizes. Your code, your glory.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              {!isAuthenticated && (
                <>
                  <Link to="/register" className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r 
                                                    from-blue-600 to-purple-600 text-white font-bold 
                                                    rounded-2xl hover:shadow-2xl hover:shadow-purple-500/30 
                                                    transition-all duration-300 text-lg flex items-center gap-2">
                    Start Battling Free
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <button className="w-full sm:w-auto px-8 py-4 border-2 border-gray-700 text-white 
                                   font-bold rounded-2xl hover:border-gray-500 transition-all duration-300 
                                   text-lg flex items-center justify-center gap-2">
                    <Play className="w-5 h-5" />
                    Watch Demo
                  </button>
                </>
              )}
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
                <Users className="w-6 h-6 text-blue-400 mb-3" />
                <div className="text-3xl font-bold text-white mb-1">100K+</div>
                <div className="text-gray-400 text-sm">Active Developers</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
                <Swords className="w-6 h-6 text-purple-400 mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{liveBattles}</div>
                <div className="text-gray-400 text-sm">Live Battles Now</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
                <Code className="w-6 h-6 text-green-400 mb-3" />
                <div className="text-3xl font-bold text-white mb-1">5M+</div>
                <div className="text-gray-400 text-sm">Problems Solved</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
                <Trophy className="w-6 h-6 text-yellow-400 mb-3" />
                <div className="text-3xl font-bold text-white mb-1">$500K+</div>
                <div className="text-gray-400 text-sm">Prizes Awarded</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Players Banner */}
      <section className="py-12 bg-gray-800/30 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8 text-yellow-400" />
              <div>
                <h3 className="text-white font-bold text-lg">Season 5 Champions</h3>
                <p className="text-gray-400 text-sm">Current top performers</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              {topPlayers.map((player, index) => (
                <div key={player.username} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                    index === 0 ? 'from-yellow-500 to-orange-500' :
                    index === 1 ? 'from-gray-400 to-gray-500' :
                    'from-orange-600 to-orange-700'
                  } flex items-center justify-center text-white font-bold`}>
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{player.username}</div>
                    <div className="text-gray-400 text-xs">{player.rating} ELO</div>
                  </div>
                </div>
              ))}
              <Link to="/leaderboard" className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Dominate</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Professional-grade tools and features used by top competitive programmers worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-gray-800/50 border border-gray-700/50 rounded-2xl p-8 
                                         hover:border-gray-600 hover:bg-gray-800/80 transition-all duration-300
                                         hover:shadow-2xl hover:shadow-blue-500/5">
                <div className={`${feature.bgColor} p-3 rounded-xl inline-block mb-5`}>
                  <div className={feature.color}>
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">Start competing in minutes</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Sign Up', desc: 'Create your free account in seconds', icon: <Users className="w-6 h-6" /> },
              { step: '02', title: 'Choose Mode', desc: 'Practice, battle, or tournament', icon: <Target className="w-6 h-6" /> },
              { step: '03', title: 'Code & Solve', desc: 'Write solutions in your language', icon: <Code className="w-6 h-6" /> },
              { step: '04', title: 'Win & Rank Up', desc: 'Climb leaderboards, earn prizes', icon: <Medal className="w-6 h-6" /> }
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl 
                              flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/20">
                  <span className="text-2xl font-black text-white">{item.step}</span>
                </div>
                <h4 className="text-white font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-400 text-lg">Start free, upgrade when you're ready</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <div key={i} className={`relative bg-gray-800/50 border rounded-2xl p-8 
                                     ${plan.popular ? 'border-purple-500/50 shadow-2xl shadow-purple-500/20' : 'border-gray-700/50'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r 
                                from-purple-600 to-pink-600 rounded-full text-white text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-black text-white">${plan.price}</span>
                  <span className="text-gray-400">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-300">
                      <Star className="w-4 h-4 text-green-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/25' 
                    : 'border-2 border-gray-600 text-white hover:border-gray-500'
                }`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative">
              <h2 className="text-4xl font-black text-white mb-4">Ready to Prove Your Skills?</h2>
              <p className="text-blue-100 text-lg mb-8">Join 100,000+ developers competing daily</p>
              {!isAuthenticated && (
                <Link to="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-white 
                                                text-gray-900 font-bold rounded-2xl hover:bg-gray-100 
                                                transition-all duration-300 shadow-2xl text-lg">
                  Create Free Account
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Code className="w-6 h-6 text-blue-400" />
                <span className="text-white font-bold text-lg">CodeBattle</span>
              </div>
              <p className="text-gray-400 text-sm">The ultimate competitive coding platform.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Tournaments', 'API'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
              { title: 'Support', links: ['Help Center', 'Community', 'Contact', 'Status'] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-semibold mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, j) => (
                    <li key={j}><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2024 CodeBattle. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
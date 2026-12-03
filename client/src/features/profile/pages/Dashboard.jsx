import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  Code, Trophy, TrendingUp, Clock, Target, Swords, 
  ChevronRight, BookOpen, ArrowUp
} from 'lucide-react';
import { profileApi } from '../api/profileApi';

const Dashboard = () => {
  const { user } = useSelector(state => state.auth);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUserStats = useCallback(async (signal) => {
    try {
      // This will return empty/null for new users
      const data = await profileApi.getUserStats();
      if (!signal?.aborted) setStats(data);
    } catch (error) {
      if (!signal?.aborted) console.error('Failed to fetch stats:', error);
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void fetchUserStats(controller.signal);
    }, 0);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [fetchUserStats]);

  // New user empty state
  const isNewUser = !stats || (stats.totalBattles === 0 && stats.problemsSolved === 0);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Welcome, {user?.username || 'Coder'}! 👋
              </h1>
              <p className="text-gray-400 mt-1">
                {isNewUser 
                  ? 'Start your coding journey by solving your first problem or joining a battle!'
                  : `Keep up the great work! You're making progress.`
                }
              </p>
            </div>
            <Link
              to="/battle"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 
                       hover:to-purple-500 text-white font-medium rounded-xl transition-all duration-200 
                       shadow-lg shadow-purple-500/25 flex items-center gap-2"
            >
              <Swords size={20} />
              Start New Battle
            </Link>
          </div>
        </div>
      </div>

      {isNewUser ? (
        /* New User Onboarding View */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Quick Start Guide */}
          <div className="mb-12">
            <h2 className="text-xl font-semibold text-white mb-6">Quick Start Guide</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: <BookOpen size={24} className="text-blue-400" />,
                  title: 'Practice Problems',
                  description: 'Start with easy problems to warm up. No pressure, no timer.',
                  action: 'Browse Problems',
                  link: '/problems',
                  color: 'from-blue-500/20 to-blue-600/20 border-blue-500/30'
                },
                {
                  icon: <Swords size={24} className="text-purple-400" />,
                  title: 'Join a Battle',
                  description: 'Test your skills against real opponents in live coding duels.',
                  action: 'Find Opponent',
                  link: '/matchmaking',
                  color: 'from-purple-500/20 to-purple-600/20 border-purple-500/30'
                },
                {
                  icon: <Trophy size={24} className="text-yellow-400" />,
                  title: 'Enter Tournament',
                  description: 'Compete in weekly tournaments and win prizes.',
                  action: 'View Tournaments',
                  link: '/tournaments',
                  color: 'from-yellow-500/20 to-yellow-600/20 border-yellow-500/30'
                }
              ].map((item, index) => (
                <Link
                  key={index}
                  to={item.link}
                  className={`group bg-gradient-to-br ${item.color} border rounded-xl p-6 
                           hover:scale-105 transition-all duration-300 cursor-pointer`}
                >
                  <div className="bg-gray-800/50 p-3 rounded-lg inline-block mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{item.description}</p>
                  <span className="text-sm font-medium text-blue-400 group-hover:text-blue-300 
                                flex items-center gap-1 transition-colors">
                    {item.action}
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Stats Overview (All Zero for New Users) */}
          <div className="mb-12">
            <h2 className="text-xl font-semibold text-white mb-6">Your Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Problems Solved', value: '0', icon: <Code size={20} className="text-blue-400" /> },
                { label: 'Battles Won', value: '0', icon: <Trophy size={20} className="text-yellow-400" /> },
                { label: 'Current Rating', value: '1000', icon: <TrendingUp size={20} className="text-green-400" /> },
                { label: 'Win Rate', value: '0%', icon: <Target size={20} className="text-purple-400" /> }
              ].map((stat, index) => (
                <div key={index} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {stat.icon}
                    <span className="text-gray-400 text-sm">{stat.label}</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity (Empty) */}
          <div className="mb-12">
            <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
            <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-12 text-center">
              <div className="bg-gray-700/50 p-4 rounded-full inline-block mb-4">
                <Clock size={32} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">No Activity Yet</h3>
              <p className="text-gray-400 mb-6 max-w-md mx-auto">
                Your recent battles, practice sessions, and achievements will appear here.
                Start coding to build your history!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/problems"
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl 
                           transition-colors duration-200 font-medium"
                >
                  Solve a Problem
                </Link>
                <Link
                  to="/matchmaking"
                  className="px-6 py-3 border border-gray-600 text-gray-300 
                           hover:text-white hover:border-gray-500 rounded-xl 
                           transition-colors duration-200 font-medium"
                >
                  Find Opponent
                </Link>
              </div>
            </div>
          </div>

          {/* Learning Path */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-6">Recommended Learning Path</h2>
            <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-6">
              <div className="space-y-4">
                {[
                  { step: '01', title: 'Complete Profile Setup', status: 'pending', description: 'Add your skills and preferences' },
                  { step: '02', title: 'Solve 5 Easy Problems', status: 'pending', description: 'Get comfortable with the platform' },
                  { step: '03', title: 'Win Your First Battle', status: 'pending', description: 'Compete against another beginner' },
                  { step: '04', title: 'Reach 1100 Rating', status: 'pending', description: 'Show consistent performance' },
                  { step: '05', title: 'Enter First Tournament', status: 'pending', description: 'Compete for prizes' }
                ].map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-700/50 rounded-full flex items-center justify-center text-gray-400 font-bold text-sm">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{step.title}</h4>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                    <div className="px-3 py-1 bg-yellow-500/10 text-yellow-400 text-xs rounded-full font-medium">
                      Pending
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Existing User Dashboard */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Problems Solved', value: stats?.problemsSolved || 0, icon: <Code size={20} className="text-blue-400" />, change: '+12' },
              { label: 'Battles Won', value: stats?.battlesWon || 0, icon: <Trophy size={20} className="text-yellow-400" />, change: '+3' },
              { label: 'Current Rating', value: stats?.rating || 1000, icon: <TrendingUp size={20} className="text-green-400" />, change: '+45' },
              { label: 'Win Rate', value: `${stats?.winRate || 0}%`, icon: <Target size={20} className="text-purple-400" />, change: '+2%' }
            ].map((stat, index) => (
              <div key={index} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                  {stat.icon}
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">{stat.value}</span>
                  <span className="text-green-400 text-sm flex items-center gap-1">
                    <ArrowUp size={12} />
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Battles */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Recent Battles</h3>
                {/* Battle history would go here */}
                <p className="text-gray-400 text-center py-8">Your recent battles will appear here</p>
              </div>
            </div>

            {/* Leaderboard Preview */}
            <div>
              <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Top Players</h3>
                {/* Leaderboard preview would go here */}
                <p className="text-gray-400 text-center py-8">Leaderboard loading...</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
// features/battle/pages/ArenaLobbyPage.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMatchmaking } from '../hooks/useMatchmaking';
import { useAuth } from '@/features/auth/hooks/useAuth';
import FindMatch from '../components/lobby/FindMatch';
import ChallengePlayer from '../components/lobby/ChallengePlayer';
import QuickMatch from '../components/lobby/QuickMatch';
import PracticeCard from '../components/lobby/PracticeCard';

export default function ArenaLobbyPage() {
  const [activeTab, setActiveTab] = useState('quick'); // quick | challenge | practice
  const { matchmaking, quickMatch, rankedMatch } = useMatchmaking();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Battle Arena
            </h1>
            <p className="text-gray-400 mt-2">Challenge coders worldwide</p>
          </div>
          
          <Link
            to="/practice"
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            Practice Mode
          </Link>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
            <p className="text-gray-400 text-sm">Your ELO</p>
            <p className="text-2xl font-bold text-blue-400">{user?.elo || 1200}</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
            <p className="text-gray-400 text-sm">Battles Won</p>
            <p className="text-2xl font-bold text-green-400">{user?.wins || 0}</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
            <p className="text-gray-400 text-sm">Win Rate</p>
            <p className="text-2xl font-bold text-purple-400">
              {user?.totalBattles ? Math.round((user.wins / user.totalBattles) * 100) : 0}%
            </p>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
            <p className="text-gray-400 text-sm">Players Online</p>
            <p className="text-2xl font-bold text-yellow-400">
              {matchmaking.playersInQueue || 0}
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          {['quick', 'challenge', 'practice'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg capitalize transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {tab} Match
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTab === 'quick' && (
            <>
              <QuickMatch onQuickMatch={quickMatch} onRankedMatch={rankedMatch} />
              <FindMatch matchmaking={matchmaking} />
            </>
          )}
          
          {activeTab === 'challenge' && (
            <ChallengePlayer />
          )}
          
          {activeTab === 'practice' && (
            <PracticeCard />
          )}
        </div>

        {/* Recent Battles */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Recent Battles</h2>
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
            <p className="text-gray-400 text-center">No recent battles</p>
          </div>
        </div>
      </div>
    </div>
  );
}
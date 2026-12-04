// features/dashboard/components/StatsOverview.jsx
import { useEffect, useState } from 'react';
import Card from '@/shared/components/Card/Card';
import { useSelector } from 'react-redux';
import { profileApi } from '@/features/profile/api/profileApi';

export default function StatsOverview() {
  const { user } = useSelector((state) => state.auth);
  const [profileStats, setProfileStats] = useState(null);

  useEffect(() => {
    let active = true;

    profileApi.getUserStats()
      .then((response) => {
        const payload = response?.stats || response?.data?.stats || response?.data || response;
        if (active && payload && typeof payload === 'object') setProfileStats(payload);
      })
      .catch((error) => {
        // Keep the dashboard usable with the authenticated profile if stats are unavailable.
        console.error('[DASHBOARD] Unable to load profile stats:', error);
      });

    return () => {
      active = false;
    };
  }, []);

  const totalBattles = Number(profileStats?.totalBattles ?? user?.totalBattles ?? 0);
  const wins = Number(profileStats?.wins ?? profileStats?.battlesWon ?? user?.wins ?? 0);
  const rating = profileStats?.elo ?? profileStats?.rating ?? user?.elo ?? 1200;
  const calculatedWinRate = totalBattles > 0 ? Math.round((wins / totalBattles) * 100) : 0;
  const winRate = profileStats?.winRate ?? user?.winRate ?? calculatedWinRate;

  const stats = [
    { label: 'ELO Rating', value: rating, color: 'text-blue-400', icon: '⭐' },
    { label: 'Battles', value: totalBattles, color: 'text-green-400', icon: '⚔️' },
    { label: 'Wins', value: wins, color: 'text-purple-400', icon: '🏆' },
    { label: 'Win Rate', value: `${winRate}%`, color: 'text-yellow-400', icon: '📈' }
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{stat.icon}</span>
            <div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className={`text-2xl font-bold tabular-nums ${stat.color}`}>{stat.value}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
// features/dashboard/components/StatsOverview.jsx
import Card from '@/shared/components/Card/Card';
import { useSelector } from 'react-redux';

export default function StatsOverview() {
  const { user } = useSelector((state) => state.auth);

  const stats = [
    { label: 'ELO Rating', value: user?.elo || 1200, color: 'text-blue-400', icon: '⭐' },
    { label: 'Battles', value: user?.totalBattles || 0, color: 'text-green-400', icon: '⚔️' },
    { label: 'Wins', value: user?.wins || 0, color: 'text-purple-400', icon: '🏆' },
    { label: 'Win Rate', value: `${user?.totalBattles ? Math.round((user.wins / user.totalBattles) * 100) : 0}%`, color: 'text-yellow-400', icon: '📈' }
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{stat.icon}</span>
            <div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
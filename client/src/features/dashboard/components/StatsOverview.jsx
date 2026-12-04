// features/dashboard/components/StatsOverview.jsx
import Card from '@/shared/components/Card/Card';
import { useSelector } from 'react-redux';

export default function StatsOverview() {
  const { user } = useSelector((state) => state.auth);

  const totalBattles = Number(user?.totalBattles ?? 0);
  const wins = Number(user?.wins ?? 0);
  const rating = user?.elo ?? 1200;
  const winRate = totalBattles > 0 ? Math.round((wins / totalBattles) * 100) : 0;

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
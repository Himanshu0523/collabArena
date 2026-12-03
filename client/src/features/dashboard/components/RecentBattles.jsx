// features/dashboard/components/RecentBattles.jsx
import Card from '@/shared/components/Card/Card';
import EmptyState from '@/shared/components/EmptyState/EmptyState';

const mockBattles = [
  { id: 1, opponent: 'CodeMaster', result: 'win', score: '100-85', date: '2h ago' },
  { id: 2, opponent: 'DevGuru', result: 'loss', score: '70-100', date: '5h ago' },
  { id: 3, opponent: 'JSPro', result: 'win', score: '100-90', date: '1d ago' }
];

export default function RecentBattles() {
  if (!mockBattles.length) {
    return (
      <Card>
        <h3 className="text-lg font-semibold text-white mb-4">Recent Battles</h3>
        <EmptyState icon="⚔️" title="No battles yet" description="Start your first battle!" />
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="text-lg font-semibold text-white mb-4">Recent Battles</h3>
      <div className="space-y-3">
        {mockBattles.map((battle) => (
          <div key={battle.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
            <div>
              <p className="text-white text-sm font-medium">{battle.opponent}</p>
              <p className="text-gray-500 text-xs">{battle.date}</p>
            </div>
            <div className="text-right">
              <p className={`text-sm font-medium ${
                battle.result === 'win' ? 'text-green-400' : 'text-red-400'
              }`}>
                {battle.result.toUpperCase()}
              </p>
              <p className="text-gray-500 text-xs">{battle.score}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
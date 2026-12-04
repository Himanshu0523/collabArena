// features/dashboard/components/RecentBattles.jsx
import Card from '@/shared/components/Card/Card';
import EmptyState from '@/shared/components/EmptyState/EmptyState';

export default function RecentBattles() {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-white mb-4">Recent Battles</h3>
      <EmptyState
        icon="⚔️"
        title="Battle history unavailable"
        description="Completed matches will appear here once the battle-history API is connected."
      />
    </Card>
  );
}

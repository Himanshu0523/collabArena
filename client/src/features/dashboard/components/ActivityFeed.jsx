// features/dashboard/components/ActivityFeed.jsx
import Card from '@/shared/components/Card/Card';
import EmptyState from '@/shared/components/EmptyState/EmptyState';

export default function ActivityFeed() {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-white mb-4">Activity</h3>
      <EmptyState
        icon="📈"
        title="No activity data available"
        description="Your verified battle and practice activity will appear here when the activity feed is connected."
      />
    </Card>
  );
}

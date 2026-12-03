// features/dashboard/components/ActivityFeed.jsx
import Card from '@/shared/components/Card/Card';

const activities = [
  { text: 'You won against CodeMaster', time: '2h ago', type: 'win' },
  { text: 'New achievement unlocked: First Win', time: '5h ago', type: 'achievement' },
  { text: 'You solved 3 practice problems', time: '1d ago', type: 'practice' }
];

export default function ActivityFeed() {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-white mb-4">Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex gap-3">
            <div className={`
              w-2 h-2 rounded-full mt-2
              ${activity.type === 'win' ? 'bg-green-400' : 
                activity.type === 'achievement' ? 'bg-yellow-400' : 'bg-blue-400'}
            `} />
            <div>
              <p className="text-gray-300 text-sm">{activity.text}</p>
              <p className="text-gray-500 text-xs">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
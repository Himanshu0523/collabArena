import Avatar from '@/shared/components/Avatar/Avatar';

export default function OpponentPanel({ opponent }) {
  return (
    <div className="flex items-center gap-3 justify-end">
      <div className="mr-2">
        <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-purple-500 rounded-full transition-all duration-300"
            style={{ width: `${opponent?.progress || 0}%` }}
          />
        </div>
        <p className="text-gray-500 text-xs mt-1 text-right">{opponent?.progress || 0}%</p>
      </div>
      <div className="text-right">
        <p className="text-white text-sm font-medium">{opponent?.username || 'Opponent'}</p>
        <p className="text-gray-500 text-xs">ELO: {opponent?.elo || 1200}</p>
      </div>
      <Avatar 
        src={opponent?.avatar} 
        alt={opponent?.username} 
        size="sm"
      />
    </div>
  );
}
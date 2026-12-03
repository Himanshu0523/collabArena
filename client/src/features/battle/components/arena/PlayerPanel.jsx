import Avatar from '@/shared/components/Avatar/Avatar';

export default function PlayerPanel({ player }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar 
        src={player?.avatar} 
        alt={player?.username} 
        size="sm"
        online={true}
      />
      <div>
        <p className="text-white text-sm font-medium">{player?.username || 'You'}</p>
        <p className="text-gray-500 text-xs">ELO: {player?.elo || 1200}</p>
      </div>
      <div className="ml-2">
        <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 rounded-full transition-all duration-300"
            style={{ width: `${player?.progress || 0}%` }}
          />
        </div>
        <p className="text-gray-500 text-xs mt-1">{player?.progress || 0}%</p>
      </div>
    </div>
  );
}
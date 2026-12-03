import Card from '@/shared/components/Card/Card';

export default function FindMatch({ matchmaking }) {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-white mb-4">Find a Match</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Players in queue</span>
          <span className="text-blue-400 font-medium">
            {matchmaking?.playersInQueue || 0}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Estimated wait</span>
          <span className="text-blue-400 font-medium">
            {matchmaking?.estimatedWait 
              ? `${Math.floor(matchmaking.estimatedWait / 60)}m ${matchmaking.estimatedWait % 60}s`
              : 'Calculating...'}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Your ELO range</span>
          <span className="text-blue-400 font-medium">±200</span>
        </div>
      </div>
    </Card>
  );
}
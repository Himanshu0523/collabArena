import { useQueueStatus } from '../../hooks/useQueueStatus';

export default function MatchmakingQueue({ matchmaking }) {
  const { dots, formatQueueTime, getQueueMessage } = useQueueStatus(
    matchmaking?.queueTime
  );

  return (
    <div className="text-center">
      <div className="w-20 h-20 mx-auto mb-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      
      <h3 className="text-2xl font-bold text-white mb-2">
        {getQueueMessage(matchmaking?.queueStatus)}
      </h3>
      
      {matchmaking?.queueStatus === 'searching' && (
        <p className="text-gray-400">
          Time elapsed: {formatQueueTime(matchmaking.queueTime)}
        </p>
      )}
    </div>
  );
}
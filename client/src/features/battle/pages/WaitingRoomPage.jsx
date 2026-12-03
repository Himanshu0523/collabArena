// features/battle/pages/WaitingRoomPage.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMatchmaking } from '../hooks/useMatchmaking';
import { useQueueStatus } from '../hooks/useQueueStatus';

export default function WaitingRoomPage() {
  const { matchmaking, leaveQueue } = useMatchmaking();
  const navigate = useNavigate();
  const { dots, formatQueueTime, getQueueMessage } = useQueueStatus(
    matchmaking.queueTime
  );

  useEffect(() => {
    if (matchmaking.matchFound) {
      navigate(`/arena/${matchmaking.battleId}`);
    }
  }, [matchmaking.matchFound, matchmaking.battleId, navigate]);

  const handleCancel = () => {
    leaveQueue();
    navigate('/arena');
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-center">
        {/* Animated Search Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>

        {/* Status Message */}
        <h2 className="text-3xl font-bold text-white mb-4">
          {getQueueMessage(matchmaking.queueStatus)}
        </h2>

        {/* Queue Timer */}
        {matchmaking.queueStatus === 'searching' && (
          <p className="text-gray-400 text-lg mb-2">
            Time in queue: {formatQueueTime(matchmaking.queueTime)}
          </p>
        )}

        {/* Estimated Wait */}
        {matchmaking.estimatedWait && (
          <p className="text-gray-500 mb-6">
            Estimated wait: {formatQueueTime(matchmaking.estimatedWait)}
          </p>
        )}

        {/* Players in Queue */}
        {matchmaking.playersInQueue > 0 && (
          <p className="text-gray-500 mb-8">
            {matchmaking.playersInQueue} players searching
          </p>
        )}

        {/* Cancel Button */}
        <button
          onClick={handleCancel}
          className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
        >
          Cancel Search
        </button>

        {/* Queue Tips */}
        <div className="mt-12 max-w-md mx-auto">
          <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-4">
            While you wait
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
              <span className="text-2xl">📚</span>
              <p className="text-gray-400 text-sm mt-2">Review problems</p>
            </div>
            <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
              <span className="text-2xl">🎯</span>
              <p className="text-gray-400 text-sm mt-2">Practice mode</p>
            </div>
            <div className="bg-gray-900 p-4 rounded-lg border border-gray-800">
              <span className="text-2xl">🏆</span>
              <p className="text-gray-400 text-sm mt-2">Leaderboard</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
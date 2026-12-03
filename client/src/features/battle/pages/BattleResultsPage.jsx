import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { battleAPI } from '../api/battle.api';
import { setSubmissionResult, setError } from '../store/battleSlice';
import ResultsModal from '../components/results/ResultsModal';
import StatsComparison from '../components/results/StatsComparison';
import ELOChange from '../components/results/ELOChange';
import RematchButton from '../components/results/RematchButton';

export default function BattleResultsPage() {
  const { battleId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { player, opponent, showResults } = useSelector((state) => state.battle);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const results = await battleAPI.getBattleResults(battleId);
        dispatch(setSubmissionResult(results));
      } catch (error) {
        dispatch(setError(error.message));
      }
    };

    if (!player.results) {
      fetchResults();
    }
  }, [battleId, dispatch, player.results]);

  if (!showResults && !player.results) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-xl">Loading results...</div>
      </div>
    );
  }

  const isWinner = player.results?.winner === player.id;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className={`text-6xl mb-4 ${isWinner ? 'animate-bounce' : ''}`}>
            {isWinner ? '🏆' : '💪'}
          </div>
          <h1 className="text-4xl font-bold mb-2">
            {isWinner ? 'Victory!' : 'Defeat!'}
          </h1>
          <p className="text-gray-400 text-lg">
            {isWinner 
              ? 'You won the battle!' 
              : 'Better luck next time!'}
          </p>
        </div>

        {/* Results Card */}
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-8 mb-8">
          <div className="grid grid-cols-2 gap-8">
            {/* Player Result */}
            <div className="text-center">
              <img
                src={player.avatar || '/default-avatar.png'}
                alt={player.username}
                className="w-20 h-20 rounded-full mx-auto mb-4"
              />
              <h2 className="text-xl font-semibold">{player.username}</h2>
              <p className="text-gray-400">You</p>
              <div className="mt-4">
                <p className="text-3xl font-bold text-blue-400">
                  {player.results?.score || 0}
                </p>
                <p className="text-gray-500 text-sm">points</p>
              </div>
            </div>

            {/* VS Divider */}
            <div className="flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-600">VS</span>
            </div>

            {/* Opponent Result */}
            <div className="text-center">
              <img
                src={opponent.avatar || '/default-avatar.png'}
                alt={opponent.username}
                className="w-20 h-20 rounded-full mx-auto mb-4"
              />
              <h2 className="text-xl font-semibold">{opponent.username}</h2>
              <p className="text-gray-400">Opponent</p>
              <div className="mt-4">
                <p className="text-3xl font-bold text-purple-400">
                  {opponent.results?.score || 0}
                </p>
                <p className="text-gray-500 text-sm">points</p>
              </div>
            </div>
          </div>
        </div>

        {/* ELO Change */}
        <ELOChange 
          playerElo={player.results?.eloChange}
          playerNewElo={player.results?.newElo}
        />

        {/* Stats Comparison */}
        <StatsComparison 
          playerStats={player.results?.stats}
          opponentStats={opponent.results?.stats}
        />

        {/* Actions */}
        <div className="flex gap-4 justify-center mt-8">
          <RematchButton battleId={battleId} />
          <button
            onClick={() => navigate('/arena')}
            className="px-8 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            Back to Arena
          </button>
          <button
            onClick={() => navigate(`/hybrid/${battleId}`)}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg transition-all"
          >
            View AI Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
// features/battle/pages/BattleArenaPage.jsx
import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBattle } from '../hooks/useBattle';
import { useBattleTimer } from '../hooks/useBattleTimer';
import CodeEditor from '../components/arena/CodeEditor';
import ProblemPanel from '../components/arena/ProblemPanel';
import PlayerPanel from '../components/arena/PlayerPanel';
import OpponentPanel from '../components/arena/OpponentPanel';
import CountdownTimer from '../components/arena/CountdownTimer';
import BattleChat from '../components/arena/BattleChat';
import SubmitButton from '../components/arena/SubmitButton';

export default function BattleArenaPage() {
  const { battleId } = useParams();
  const navigate = useNavigate();
  const { battle, handleCodeChange, submitSolution, leaveBattle } = useBattle(battleId);
  const { timeLeft, formattedTime, isTimeUp } = useBattleTimer(battle.timeRemaining);

  // Handle battle end
  useEffect(() => {
    if (battle.status === 'ended' || isTimeUp) {
      navigate(`/arena/${battleId}/results`);
    }
  }, [battle.status, isTimeUp, battleId, navigate]);

  if (battle.loading) {
    return (
      <div className="h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-xl">Loading battle...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-arena-bg">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <button
            onClick={leaveBattle}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← Leave
          </button>
          <h1 className="text-lg font-semibold text-white">
            Battle Arena
          </h1>
        </div>

        <CountdownTimer time={formattedTime} isTimeUp={isTimeUp} />

        <SubmitButton 
          onSubmit={submitSolution}
          disabled={battle.player.submitted}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Problem Panel */}
        <div className="w-1/4 border-r border-gray-800">
          <ProblemPanel problem={battle.problem} />
        </div>

        {/* Center - Code Editor */}
        <div className="flex-1 flex flex-col">
          {/* Editor Header */}
          <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
            <PlayerPanel player={battle.player} />
            <div className="text-gray-400 text-sm">vs</div>
            <OpponentPanel opponent={battle.opponent} />
          </div>

          {/* Editor */}
          <div className="flex-1">
            <CodeEditor
              code={battle.player.code}
              language={battle.player.language}
              onChange={handleCodeChange}
              readOnly={battle.player.submitted}
            />
          </div>

          {/* Status Bar */}
          <div className="px-4 py-2 bg-gray-900 border-t border-gray-800 flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span className="text-gray-400">
                Language: {battle.player.language}
              </span>
              <span className="text-gray-400">
                Progress: {battle.player.progress}%
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-2 py-1 rounded text-xs ${
                battle.player.submitted 
                  ? 'bg-green-900 text-green-400' 
                  : 'bg-gray-800 text-gray-400'
              }`}>
                {battle.player.submitted ? 'Submitted' : 'Drafting'}
              </span>
            </div>
          </div>
        </div>

        {/* Chat Panel */}
        <div className="w-1/4 border-l border-gray-800">
          <BattleChat 
            messages={battle.messages}
            battleId={battleId}
          />
        </div>
      </div>
    </div>
  );
}
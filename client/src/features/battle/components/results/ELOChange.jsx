export default function ELOChange({ playerElo, playerNewElo }) {
  if (!playerElo && playerElo !== 0) return null;

  const isGain = playerElo > 0;

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 mb-6 text-center">
      <p className="text-gray-400 text-sm mb-2">ELO Rating Change</p>
      <div className="flex items-center justify-center gap-4">
        <span className="text-2xl font-bold text-white">
          {playerNewElo || 1200}
        </span>
        <span className={`
          text-lg font-bold px-3 py-1 rounded-full
          ${isGain ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}
        `}>
          {isGain ? '+' : ''}{playerElo}
        </span>
      </div>
    </div>
  );
}
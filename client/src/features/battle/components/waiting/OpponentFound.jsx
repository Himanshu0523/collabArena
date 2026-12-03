import { useEffect } from 'react';

export default function OpponentFound({ opponent, onCountdownEnd }) {
  useEffect(() => {
    const timer = setTimeout(onCountdownEnd, 3000);
    return () => clearTimeout(timer);
  }, [onCountdownEnd]);

  return (
    <div className="text-center">
      <div className="text-6xl mb-6 animate-bounce">⚔️</div>
      <h2 className="text-3xl font-bold text-white mb-4">Opponent Found!</h2>
      
      <div className="flex items-center justify-center gap-8 mb-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-2 flex items-center justify-center text-2xl">
            😎
          </div>
          <p className="text-white text-sm font-medium">You</p>
        </div>
        <span className="text-gray-600 text-2xl">VS</span>
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-600 rounded-full mx-auto mb-2 flex items-center justify-center text-2xl">
            🧑‍💻
          </div>
          <p className="text-white text-sm font-medium">{opponent?.username}</p>
        </div>
      </div>
      
      <p className="text-gray-400">Battle starting soon...</p>
    </div>
  );
}
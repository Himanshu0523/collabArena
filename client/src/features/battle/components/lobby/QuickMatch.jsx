import Card from '@/shared/components/Card/Card';
import Button from '@/shared/components/Button/Button';

export default function QuickMatch({ mode = 'quick', onQuickMatch, onRankedMatch }) {
  return (
    <Card>
      <div className="mb-6"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">{mode === 'ranked' ? 'Competitive queue' : 'Casual queue'}</p><h3 className="mt-1 text-xl font-semibold text-white">{mode === 'ranked' ? 'Ranked Match' : 'Quick Match'}</h3><p className="mt-2 text-sm text-gray-400">{mode === 'ranked' ? 'Compete for ELO and climb the leaderboard.' : 'Get paired quickly for a focused coding duel.'}</p></div>
      
      <div className="space-y-4">
        {mode === 'ranked' ? (
          <Button variant="primary" size="lg" className="w-full" onClick={onRankedMatch}>
            <span className="flex items-center justify-center gap-2">🏆 Join Ranked Queue</span>
          </Button>
        ) : (
          <Button variant="primary" size="lg" className="w-full" onClick={onQuickMatch}>
            <span className="flex items-center justify-center gap-2">⚡ Find Quick Match</span>
          </Button>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-800">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>🏆</span>
          <span>{mode === 'ranked' ? 'Your rating changes based on verified match results.' : 'Casual matches are designed for fast, low-pressure competition.'}</span>
        </div>
      </div>
    </Card>
  );
}
import Card from '@/shared/components/Card/Card';
import Button from '@/shared/components/Button/Button';

export default function QuickMatch({ onQuickMatch, onRankedMatch }) {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-white mb-6">Quick Match</h3>
      
      <div className="space-y-4">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={onQuickMatch}
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Quick Match
          </span>
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={onRankedMatch}
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            Ranked Match
          </span>
        </Button>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-800">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>🏆</span>
          <span>Ranked matches affect your ELO rating</span>
        </div>
      </div>
    </Card>
  );
}
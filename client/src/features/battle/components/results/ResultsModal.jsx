import Modal from '@/shared/components/Modal/Modal';
import Button from '@/shared/components/Button/Button';
import Confetti from '@/shared/components/Confetti/Confetti';

export default function ResultsModal({ isOpen, onClose, isWinner, results }) {
  return (
    <>
      <Confetti trigger={isOpen && isWinner} />
      <Modal isOpen={isOpen} onClose={onClose} title="Battle Results" size="lg">
        <div className="text-center py-4">
          <div className="text-6xl mb-4">
            {isWinner ? '🏆' : '💪'}
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            {isWinner ? 'Victory!' : 'Good Effort!'}
          </h3>
          
          <div className="grid grid-cols-2 gap-6 mt-6">
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-gray-400 text-sm">Your Score</p>
              <p className="text-2xl font-bold text-blue-400">
                {results?.player?.score || 0}
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-gray-400 text-sm">Opponent Score</p>
              <p className="text-2xl font-bold text-purple-400">
                {results?.opponent?.score || 0}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Button onClick={onClose} className="w-full">
              View Details
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
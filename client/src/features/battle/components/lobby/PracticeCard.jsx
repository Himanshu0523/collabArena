import { useNavigate } from 'react-router-dom';
import Card from '@/shared/components/Card/Card';
import Button from '@/shared/components/Button/Button';

export default function PracticeCard() {
  const navigate = useNavigate();

  return (
    <Card className="lg:col-span-2">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">Practice Mode</h3>
          <p className="text-gray-400 text-sm mb-4">
            Solve problems at your own pace without affecting your ELO rating.
            Perfect for warming up or learning new concepts.
          </p>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <span className="text-green-400">✓</span> No time pressure
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <span className="text-green-400">✓</span> AI hints available
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <span className="text-green-400">✓</span> All difficulty levels
            </li>
          </ul>
          <Button onClick={() => navigate('/practice')}>
            Start Practice
          </Button>
        </div>
        <div className="text-6xl">🎯</div>
      </div>
    </Card>
  );
}
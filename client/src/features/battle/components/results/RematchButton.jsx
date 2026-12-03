import { useNavigate } from 'react-router-dom';
import Button from '@/shared/components/Button/Button';

export default function RematchButton({ battleId }) {
  const navigate = useNavigate();

  const handleRematch = () => {
    // Request rematch logic
    navigate('/arena');
  };

  return (
    <Button variant="primary" onClick={handleRematch}>
      <span className="flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Rematch
      </span>
    </Button>
  );
}
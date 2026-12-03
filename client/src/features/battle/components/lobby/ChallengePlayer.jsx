import { useState } from 'react';
import Card from '@/shared/components/Card/Card';
import Input from '@/shared/components/Input/Input';
import Button from '@/shared/components/Button/Button';
import { useMatchmaking } from '../../hooks/useMatchmaking';

export default function ChallengePlayer() {
  const [username, setUsername] = useState('');
  const { challengePlayer } = useMatchmaking();

  const handleChallenge = () => {
    if (!username.trim()) return;
    // Find player by username and challenge
    challengePlayer(username.trim());
  };

  return (
    <Card className="lg:col-span-2">
      <h3 className="text-lg font-semibold text-white mb-4">Challenge a Player</h3>
      <p className="text-gray-400 text-sm mb-4">
        Enter a username to challenge them directly
      </p>
      <div className="flex gap-3">
        <Input
          placeholder="Enter username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>}
        />
        <Button onClick={handleChallenge}>
          Challenge
        </Button>
      </div>
    </Card>
  );
}
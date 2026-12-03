import { cn } from '@/shared/utils/cn';

export default function CountdownTimer({ time, isTimeUp }) {
  const isUrgent = time && time.startsWith('00:0');

  return (
    <div className={cn(
      'px-4 py-2 rounded-lg font-mono text-lg font-bold',
      isTimeUp ? 'bg-red-900/50 text-red-400' :
      isUrgent ? 'bg-red-900/30 text-red-400 animate-pulse' :
      'bg-gray-800 text-white'
    )}>
      {time || '30:00'}
    </div>
  );
}
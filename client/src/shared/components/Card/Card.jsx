import { cn } from '@/shared/utils/cn';

export default function Card({ children, className, hover = false, onClick }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-gray-900 border border-gray-800 rounded-xl p-6',
        hover && 'hover:border-gray-700 hover:bg-gray-800/50 transition-all cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}
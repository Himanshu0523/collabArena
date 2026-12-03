import { cn } from '@/shared/utils/cn';

const variants = {
  default: 'bg-gray-800 text-gray-300',
  primary: 'bg-blue-900/50 text-blue-400',
  success: 'bg-green-900/50 text-green-400',
  danger: 'bg-red-900/50 text-red-400',
  warning: 'bg-yellow-900/50 text-yellow-400',
  purple: 'bg-purple-900/50 text-purple-400'
};

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}
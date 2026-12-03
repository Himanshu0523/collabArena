import { cn } from '@/shared/utils/cn';

export default function EmptyState({ 
  icon = '📭', 
  title = 'Nothing here', 
  description = 'No data to display yet.',
  action,
  className 
}) {
  return (
    <div className={cn('text-center py-12', className)}>
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-300 mb-2">{title}</h3>
      <p className="text-gray-500 mb-4">{description}</p>
      {action}
    </div>
  );
}
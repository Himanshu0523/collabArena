import { cn } from '@/shared/utils/cn';

const sizes = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-16 h-16 text-lg',
  xl: 'w-20 h-20 text-xl'
};

export default function Avatar({ src, alt, size = 'md', className, online }) {
  return (
    <div className="relative inline-flex">
      {src ? (
        <img
          src={src}
          alt={alt}
          className={cn('rounded-full object-cover', sizes[size], className)}
        />
      ) : (
        <div className={cn(
          'rounded-full bg-gray-700 flex items-center justify-center text-gray-300 font-medium',
          sizes[size],
          className
        )}>
          {alt?.charAt(0)?.toUpperCase() || '?'}
        </div>
      )}
      {online !== undefined && (
        <span className={cn(
          'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-900',
          online ? 'bg-green-500' : 'bg-gray-500'
        )} />
      )}
    </div>
  );
}
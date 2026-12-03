
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/shared/utils/cn';

export default function Dropdown({ trigger, children, align = 'left' }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      {isOpen && (
        <div className={cn(
          'absolute z-50 mt-2 bg-gray-900 border border-gray-800 rounded-lg shadow-xl min-w-[200px]',
          align === 'left' ? 'left-0' : 'right-0'
        )}>
          {children}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 transition-colors',
        'first:rounded-t-lg last:rounded-b-lg',
        className
      )}
    >
      {children}
    </button>
  );
}
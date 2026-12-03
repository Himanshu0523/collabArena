import { useState, useEffect, useRef } from 'react';

const LANGUAGES = [
  { 
    value: 'javascript', 
    label: 'JavaScript', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' 
  },
  { 
    value: 'python', 
    label: 'Python', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' 
  },
  { 
    value: 'cpp', 
    label: 'C++', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' 
  },
  { 
    value: 'java', 
    label: 'Java', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' 
  },
  { 
    value: 'typescript', 
    label: 'TypeScript', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' 
  }
];

export default function LanguageSelector({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Find the currently selected language details
  const currentLang = LANGUAGES.find(lang => lang.value === value) || LANGUAGES[0];

  // Close the dropdown if the user clicks anywhere outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left w-44" ref={dropdownRef}>
      {/* Active Selection Window */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full bg-gray-900 text-white text-sm px-3 py-2 
                   rounded-md border border-gray-700 hover:border-gray-600 focus:outline-none 
                   focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer"
      >
        <span className="flex items-center gap-2.5 select-none">
          <img src={currentLang.icon} alt={currentLang.label} className="w-4 h-4 object-contain" />
          {currentLang.label}
        </span>
        <span className={`text-gray-400 text-xs transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      {/* Dropdown Options List */}
      {isOpen && (
        <div className="absolute left-0 mt-1.5 w-full rounded-md bg-gray-900 border border-gray-700 shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-100">
          <div className="py-1">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.value}
                type="button"
                onClick={() => {
                  onChange(lang.value);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-2.5 w-full text-left px-3 py-2 text-sm text-gray-200 
                            hover:bg-gray-800 hover:text-white transition-colors cursor-pointer
                            ${value === lang.value ? 'bg-gray-800 text-blue-400 font-medium' : ''}`}
              >
                <img src={lang.icon} alt={lang.label} className="w-4 h-4 object-contain" />
                <span className="flex-1">{lang.label}</span>
                {value === lang.value && (
                  <span className="text-blue-400 text-xs">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
import { memo } from 'react';

const EMOTES = ['👍', '👏', '💪', '😅', '🔥', '🤔', '😎', '🚀'];

function QuickEmotes({ onEmote }) {
  return (
    <div className="px-4 py-2 bg-gray-900/50 border-t border-gray-800 backdrop-blur-sm">
      <div className="flex gap-1.5 justify-center items-center">
        {EMOTES.map((emote) => (
          <button
            key={emote}
            type="button"
            onClick={() => onEmote(emote)}
            className="text-xl p-1.5 rounded-md hover:bg-gray-800/80 
                       active:scale-95 hover:scale-125 
                       transition-all duration-150 ease-out select-none cursor-pointer"
            title={`Send ${emote}`}
          >
            {emote}
          </button>
        ))}
      </div>
    </div>
  );
}

// Wrapped in memo to prevent unnecessary re-renders during active battles
export default memo(QuickEmotes);
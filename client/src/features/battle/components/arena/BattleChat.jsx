import { useState, useRef, useEffect } from 'react';
import { battleSocket } from '../../websocket/battleSocket';
import QuickEmotes from './QuickEmotes';
import { cn } from '@/shared/utils/cn';

export default function BattleChat({ messages, battleId }) {
  const [input, setInput] = useState('');
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    battleSocket.sendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Chat Header */}
      <div className="px-4 py-3 border-b border-gray-800">
        <h3 className="text-sm font-semibold text-gray-300">Battle Chat</h3>
      </div>

      {/* Messages */}
      <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-gray-500 text-sm text-center">
            Chat is empty. Say hello!
          </p>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className={cn(
            'flex gap-2',
            msg.isMine ? 'justify-end' : 'justify-start'
          )}>
            <div className={cn(
              'max-w-[80%] rounded-lg px-3 py-2 text-sm',
              msg.isMine 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-800 text-gray-300'
            )}>
              {!msg.isMine && (
                <p className="text-xs text-gray-400 mb-1">{msg.username}</p>
              )}
              <p>{msg.message}</p>
              <p className="text-xs opacity-70 mt-1">
                {new Date(msg.timestamp).toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Emotes */}
      <QuickEmotes onEmote={(emote) => {
        battleSocket.sendMessage(emote);
      }} />

      {/* Input */}
      <div className="p-3 border-t border-gray-800">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 bg-gray-800 text-white text-sm px-3 py-2 rounded-lg 
                       border border-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 
                       text-white rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
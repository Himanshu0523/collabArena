import LanguageSelector from './LanguageSelector';

export default function EditorToolbar({ 
  language, 
  onLanguageChange, 
  onFormat, 
  onReset 
}) {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
      <div className="flex items-center gap-3">
        <LanguageSelector value={language} onChange={onLanguageChange} />
        <button
          onClick={onFormat}
          className="text-gray-400 hover:text-white text-sm transition-colors"
          title="Format code"
        >
          {'{ }'}
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onReset}
          className="text-gray-400 hover:text-red-400 text-sm transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
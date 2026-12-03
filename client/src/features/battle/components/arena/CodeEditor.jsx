// features/battle/components/arena/CodeEditor.jsx
import Editor from '@monaco-editor/react';

export default function CodeEditor({ code, language, onChange, readOnly = false }) {
  const handleChange = (value) => {
    onChange?.(value, language);
  };

  return (
    <Editor
      height="100%"
      language={language || 'javascript'}
      value={code}
      onChange={handleChange}
      theme="vs-dark"
      options={{
        fontSize: 14,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        minimap: { enabled: false },
        lineNumbers: 'on',
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 2,
        readOnly,
        padding: { top: 16 },
        suggest: { showWords: false },
        bracketPairColorization: { enabled: true },
        renderWhitespace: 'selection'
      }}
      loading={
        <div className="h-full flex items-center justify-center bg-gray-900 text-gray-400">
          Loading editor...
        </div>
      }
    />
  );
}
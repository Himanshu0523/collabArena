import { useState } from 'react';
import CodeEditor from '@/features/battle/components/arena/CodeEditor';
import Button from '@/shared/components/Button/Button';
import Badge from '@/shared/components/Badge/Badge';

export default function CodePlaygroundPage() {
  const [code, setCode] = useState('console.log("Hello, World!");');
  const [language, setLanguage] = useState('javascript');
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);

  const handleRun = async () => {
    setRunning(true);
    // Simulate Judge0 execution
    setTimeout(() => {
      setOutput('Hello, World!\n\nExecution time: 12ms\nMemory: 38.5 MB');
      setRunning(false);
    }, 1000);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      <div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-gray-800">
        <h1 className="text-lg font-semibold text-white">Code Playground</h1>
        <div className="flex items-center gap-3">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-800 text-white px-3 py-1.5 rounded border border-gray-700"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>
          <Button onClick={handleRun} loading={running} variant="success">
            Run Code
          </Button>
        </div>
      </div>
      <div className="flex-1 flex">
        <div className="flex-1">
          <CodeEditor code={code} language={language} onChange={setCode} />
        </div>
        {output && (
          <div className="w-96 bg-gray-900 border-l border-gray-800 p-4">
            <h3 className="text-sm text-gray-400 mb-2">Output:</h3>
            <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap">
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
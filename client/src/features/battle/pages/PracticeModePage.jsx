import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import CodeEditor from '../components/arena/CodeEditor';
import ProblemPanel from '../components/arena/ProblemPanel';

export default function PracticeModePage() {
  const navigate = useNavigate();
  const [code, setCode] = useState('// Start coding here...');
  const [language, setLanguage] = useState('javascript');
  const [output, setOutput] = useState('');

  const handleCodeChange = useCallback((value, lang) => {
    setCode(value);
    if (lang) setLanguage(lang);
  }, []);

  const handleRun = () => {
    // Simulate code execution
    setOutput('Code executed successfully!\nNo errors found.');
  };

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/arena')}
            className="text-gray-400 hover:text-white"
          >
            ← Back
          </button>
          <h1 className="text-lg font-semibold text-white">
            Practice Mode
          </h1>
          <span className="px-2 py-1 bg-yellow-900 text-yellow-400 text-xs rounded">
            No Pressure
          </span>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-800 text-white px-3 py-1 rounded border border-gray-700"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>
          <button
            onClick={handleRun}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
          >
            Run Code
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Problem Panel */}
        <div className="w-1/3 border-r border-gray-800">
          <ProblemPanel 
            problem={{
              title: 'Practice Problem',
              description: 'Write a function that returns the sum of two numbers.',
              examples: [
                { input: 'a=1, b=2', output: '3' },
                { input: 'a=5, b=7', output: '12' }
              ]
            }}
          />
        </div>

        {/* Code Editor */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1">
            <CodeEditor
              code={code}
              language={language}
              onChange={handleCodeChange}
            />
          </div>

          {/* Output Panel */}
          {output && (
            <div className="h-1/3 bg-gray-900 border-t border-gray-800 p-4">
              <h3 className="text-sm text-gray-400 mb-2">Output:</h3>
              <pre className="text-green-400 font-mono text-sm">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
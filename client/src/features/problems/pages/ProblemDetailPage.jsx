import { useParams } from 'react-router-dom';
import ProblemPanel from '@/features/battle/components/arena/ProblemPanel';
import CodeEditor from '@/features/battle/components/arena/CodeEditor';
import { useState } from 'react';

const mockProblem = {
  title: 'Two Sum',
  difficulty: 'easy',
  description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
  examples: [
    { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9' },
    { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
  ],
  constraints: ['2 ≤ nums.length ≤ 10⁴', '-10⁹ ≤ nums[i] ≤ 10⁹', 'Only one valid answer exists']
};

export default function ProblemDetailPage() {
  const { id } = useParams();
  const [code, setCode] = useState('// Write your solution here\n');
  const [language, setLanguage] = useState('javascript');

  return (
    <div className="h-screen flex bg-gray-950">
      <div className="w-2/5 border-r border-gray-800">
        <ProblemPanel problem={mockProblem} />
      </div>
      <div className="flex-1">
        <CodeEditor code={code} language={language} onChange={setCode} />
      </div>
    </div>
  );
}
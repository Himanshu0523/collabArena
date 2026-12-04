import { useState } from 'react';
import { Link } from 'react-router-dom';
import Table from '@/shared/components/Table/Table';
import Badge from '@/shared/components/Badge/Badge';
import Input from '@/shared/components/Input/Input';

const mockProblems = [
  { id: 1, title: 'Two Sum', difficulty: 'easy', category: 'Arrays', solved: true },
  { id: 2, title: 'Valid Parentheses', difficulty: 'easy', category: 'Stack', solved: false },
  { id: 3, title: 'Merge K Sorted Lists', difficulty: 'hard', category: 'Heap', solved: false },
  { id: 4, title: 'LRU Cache', difficulty: 'medium', category: 'Design', solved: false }
];

export default function ProblemsListPage() {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');

  const columns = [
    { 
      key: 'status',
      label: 'Status',
      render: (_, row) => (
        <span className={row.solved ? 'text-green-400' : 'text-gray-600'}>
          {row.solved ? '✓' : '○'}
        </span>
      )
    },
    { key: 'title', label: 'Title', render: (_, row) => (
      <Link to={`/problems/${row.id}`} className="text-emerald-300 hover:text-emerald-200">
        {row.title}
      </Link>
    )},
    { key: 'difficulty', label: 'Difficulty', render: (val) => (
      <Badge variant={val === 'hard' ? 'danger' : val === 'medium' ? 'warning' : 'success'}>
        {val}
      </Badge>
    )},
    { key: 'category', label: 'Category' }
  ];

  return (
    <div className="cc-page-shell min-h-screen bg-transparent text-white p-4 sm:p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Problems</h1>
        
        <div className="flex gap-4 mb-6">
          <Input
            placeholder="Search problems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="bg-[#0c1715] text-white px-4 py-2 rounded-lg border border-white/10"
          >
            <option value="all">All Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <Table columns={columns} data={mockProblems} />
      </div>
    </div>
  );
}
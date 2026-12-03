import Card from '@/shared/components/Card/Card';

export default function StatsComparison({ playerStats, opponentStats }) {
  const metrics = [
    { label: 'Execution Time', key: 'executionTime', format: (v) => `${v}ms` },
    { label: 'Memory Used', key: 'memoryUsed', format: (v) => `${v}MB` },
    { label: 'Test Cases Passed', key: 'testCasesPassed', format: (v) => v },
    { label: 'Code Length', key: 'codeLength', format: (v) => `${v} chars` },
    { label: 'Submissions', key: 'submissions', format: (v) => v }
  ];

  return (
    <Card className="mb-6">
      <h3 className="text-lg font-semibold text-white mb-4">Performance Comparison</h3>
      <div className="space-y-4">
        {metrics.map((metric) => (
          <div key={metric.key} className="flex items-center gap-4">
            <span className="text-gray-400 text-sm w-32">{metric.label}</span>
            <div className="flex-1 flex items-center gap-2">
              <span className="text-blue-400 text-sm font-medium w-16 text-right">
                {playerStats?.[metric.key] !== undefined 
                  ? metric.format(playerStats[metric.key]) 
                  : '-'}
              </span>
              <div className="flex-1 h-1 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full"
                  style={{ 
                    width: `${Math.min(100, (playerStats?.[metric.key] / 
                      Math.max(playerStats?.[metric.key], opponentStats?.[metric.key], 1)) * 100)}%` 
                  }}
                />
              </div>
              <span className="text-purple-400 text-sm font-medium w-16">
                {opponentStats?.[metric.key] !== undefined 
                  ? metric.format(opponentStats[metric.key]) 
                  : '-'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
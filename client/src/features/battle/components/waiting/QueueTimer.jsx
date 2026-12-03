export default function QueueTimer({ time, estimated }) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-gray-900 rounded-lg p-6 text-center">
      <div className="text-4xl font-mono font-bold text-blue-400 mb-2">
        {formatTime(time)}
      </div>
      <p className="text-gray-400 text-sm">Time in queue</p>
      {estimated && (
        <p className="text-gray-500 text-xs mt-2">
          Estimated: ~{formatTime(estimated)}
        </p>
      )}
    </div>
  );
}
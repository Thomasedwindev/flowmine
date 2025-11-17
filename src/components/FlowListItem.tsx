import { Flow } from '../types';

interface FlowListItemProps {
  flow: Flow;
  isSelected: boolean;
  onClick: () => void;
}

export function FlowListItem({ flow, isSelected, onClick }: FlowListItemProps) {
  const startTime = new Date(flow.startTs).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div
      onClick={onClick}
      className={`p-4 mb-2 rounded-lg cursor-pointer transition-all ${
        isSelected
          ? 'bg-blue-600 text-white'
          : 'bg-gray-800 text-gray-200 hover:bg-gray-700'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-lg">{flow.flowKey}</span>
        <span
          className={`px-2 py-1 rounded-full text-xs font-bold ${
            flow.status === 'OK'
              ? 'bg-green-500 text-white'
              : 'bg-red-500 text-white'
          }`}
        >
          {flow.status}
        </span>
      </div>
      <div className="text-sm opacity-80">
        {flow.appName} • {flow.machine}
      </div>
      <div className="text-xs opacity-60 mt-1">{startTime}</div>
    </div>
  );
}

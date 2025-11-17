import { Flow } from '../types';
import { FlowListItem } from './FlowListItem';

interface FlowListProps {
  flows: Flow[];
  selectedFlowId: string | null;
  onSelectFlow: (flowId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function FlowList({
  flows,
  selectedFlowId,
  onSelectFlow,
  searchQuery,
  onSearchChange
}: FlowListProps) {
  return (
    <div className="w-80 bg-gray-900 h-screen p-4 overflow-y-auto">
      <h2 className="text-xl font-bold text-white mb-4">Flows</h2>

      <input
        type="text"
        placeholder="Search by DOCNO..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full px-3 py-2 mb-4 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
      />

      <div>
        {flows.map((flow) => (
          <FlowListItem
            key={flow.id}
            flow={flow}
            isSelected={selectedFlowId === flow.id}
            onClick={() => onSelectFlow(flow.id)}
          />
        ))}
      </div>
    </div>
  );
}

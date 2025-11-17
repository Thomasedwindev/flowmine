import { useState, useMemo } from 'react';
import { mockFlows } from './data/mockFlows';
import { FlowList } from './components/FlowList';
import { FlowHeader } from './components/FlowHeader';
import { Tabs } from './components/Tabs';
import { Dashboard } from './components/Dashboard';
import { SequenceView } from './components/SequenceView';
import { TimelineView } from './components/TimelineView';
import { QueriesJsonView } from './components/QueriesJsonView';

type TabType = 'dashboard' | 'sequence' | 'timeline' | 'queries';

function App() {
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFlows = useMemo(() => {
    if (!searchQuery) return mockFlows;
    return mockFlows.filter((flow) =>
      flow.flowKey.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const selectedFlow = selectedFlowId ? mockFlows.find((flow) => flow.id === selectedFlowId) : null;

  const handleSelectFlow = (flowId: string) => {
    setSelectedFlowId(flowId);
    setActiveTab('sequence');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <FlowList
        flows={filteredFlows}
        selectedFlowId={selectedFlowId}
        onSelectFlow={handleSelectFlow}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="flex-1 flex flex-col">
        <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold">FlowMine Prototype</h1>
            <span className="px-3 py-1 bg-green-600 rounded-full text-xs font-semibold">
              DEV
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {selectedFlow ? (
            <>
              <FlowHeader flow={selectedFlow} />
              <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
              {activeTab === 'sequence' && <SequenceView flow={selectedFlow} />}
              {activeTab === 'timeline' && <TimelineView flow={selectedFlow} />}
              {activeTab === 'queries' && <QueriesJsonView flow={selectedFlow} />}
            </>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
                <p className="text-gray-600 mt-1">System flow monitoring and error intelligence</p>
              </div>
              <Dashboard flows={mockFlows} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

export type TabType = 'dashboard' | 'sequence' | 'timeline' | 'queries';

interface TabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function Tabs({ activeTab, onTabChange }: TabsProps) {
  const tabs: { id: Exclude<TabType, 'dashboard'>; label: string }[] = [
    { id: 'sequence', label: 'Sequence' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'queries', label: 'Queries JSON' }
  ];

  return (
    <div className="flex space-x-1 bg-gray-200 rounded-lg p-1 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === tab.id
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

import { Flow, EventLayer } from '../types';
import { Clock, AlertCircle } from 'lucide-react';

interface TimelineViewProps {
  flow: Flow;
}

function getLayerColor(layer: EventLayer): string {
  switch (layer) {
    case 'UI':
      return 'bg-blue-500 text-white';
    case 'SERVICE':
      return 'bg-purple-500 text-white';
    case 'DB':
      return 'bg-gray-500 text-white';
    default:
      return 'bg-gray-400 text-white';
  }
}

export function TimelineView({ flow }: TimelineViewProps) {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Event Timeline</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Layer</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Type</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {flow.events.map((event) => (
              <tr
                key={event.id}
                className={`border-b border-gray-200 ${
                  event.isError ? 'bg-red-50' : 'hover:bg-gray-50'
                }`}
              >
                <td className="py-3 px-4 font-mono text-xs text-gray-600">
                  <div className="flex items-center">
                    <Clock size={14} className="mr-2 text-gray-400" />
                    {formatTime(event.ts)}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${getLayerColor(
                      event.layer
                    )}`}
                  >
                    {event.layer}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-gray-700 font-medium">{event.type}</span>
                </td>
                <td className="py-3 px-4 text-gray-800 max-w-md">
                  <div className="truncate">{event.label}</div>
                  {event.errorMessage && (
                    <div className="text-xs text-red-700 mt-1">
                      Error {event.errorCode}: {event.errorMessage}
                    </div>
                  )}
                </td>
                <td className="py-3 px-4">
                  {event.isError ? (
                    <div className="flex items-center text-red-600">
                      <AlertCircle size={16} className="mr-1" />
                      <span className="text-xs font-semibold">ERROR</span>
                    </div>
                  ) : (
                    <span className="text-green-600 text-xs font-semibold">OK</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

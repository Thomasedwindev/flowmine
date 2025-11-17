import { Flow } from '../types';
import { AlertCircle } from 'lucide-react';

interface FlowHeaderProps {
  flow: Flow;
}

export function FlowHeader({ flow }: FlowHeaderProps) {
  const duration = (
    (new Date(flow.endTs).getTime() - new Date(flow.startTs).getTime()) /
    1000
  ).toFixed(2);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-gray-900">{flow.flowKey}</h1>
        <span
          className={`px-4 py-2 rounded-full text-sm font-bold ${
            flow.status === 'OK'
              ? 'bg-green-500 text-white'
              : 'bg-red-500 text-white'
          }`}
        >
          {flow.status}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <span className="text-gray-500">Application:</span>
          <span className="ml-2 font-semibold text-gray-900">{flow.appName}</span>
        </div>
        <div>
          <span className="text-gray-500">Machine:</span>
          <span className="ml-2 font-semibold text-gray-900">{flow.machine}</span>
        </div>
        <div>
          <span className="text-gray-500">Duration:</span>
          <span className="ml-2 font-semibold text-gray-900">{duration}s</span>
        </div>
      </div>

      {flow.errorSummary && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
          <AlertCircle className="text-red-600 mr-3 flex-shrink-0" size={20} />
          <div>
            <div className="font-semibold text-red-900">Error Detected</div>
            <div className="text-red-800 text-sm mt-1">{flow.errorSummary}</div>
          </div>
        </div>
      )}
    </div>
  );
}

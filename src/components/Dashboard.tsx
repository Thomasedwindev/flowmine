import { Flow } from '../types';
import { AlertCircle, CheckCircle, Clock, Zap } from 'lucide-react';

interface DashboardProps {
  flows: Flow[];
}

export function Dashboard({ flows }: DashboardProps) {
  const totalFlows = flows.length;
  const successFlows = flows.filter((f) => f.status === 'OK').length;
  const errorFlows = flows.filter((f) => f.status === 'ERROR').length;
  const successRate = totalFlows > 0 ? ((successFlows / totalFlows) * 100).toFixed(1) : '0';

  const totalDuration = flows.reduce((sum, flow) => {
    const duration =
      (new Date(flow.endTs).getTime() - new Date(flow.startTs).getTime()) / 1000;
    return sum + duration;
  }, 0);

  const avgDuration = totalFlows > 0 ? (totalDuration / totalFlows).toFixed(2) : '0';

  const flowsByApp = flows.reduce(
    (acc, flow) => {
      acc[flow.appName] = (acc[flow.appName] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const topApps = Object.entries(flowsByApp)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Flows</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalFlows}</p>
            </div>
            <Zap className="text-blue-500" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Success Rate</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{successRate}%</p>
            </div>
            <CheckCircle className="text-green-500" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Errors</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{errorFlows}</p>
            </div>
            <AlertCircle className="text-red-500" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Avg Duration</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">{avgDuration}s</p>
            </div>
            <Clock className="text-purple-500" size={32} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Flow Status Distribution</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Success</span>
                <span className="text-sm font-bold text-gray-900">{successFlows}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all"
                  style={{ width: `${totalFlows > 0 ? (successFlows / totalFlows) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Error</span>
                <span className="text-sm font-bold text-gray-900">{errorFlows}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-red-500 h-3 rounded-full transition-all"
                  style={{ width: `${totalFlows > 0 ? (errorFlows / totalFlows) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Applications</h3>
          <div className="space-y-3">
            {topApps.length > 0 ? (
              topApps.map(([app, count]) => (
                <div key={app} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{app}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(count / totalFlows) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-6 text-right">{count}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No data available</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Flows</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Flow Key</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Application</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Duration</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Started</th>
              </tr>
            </thead>
            <tbody>
              {flows.slice(0, 5).map((flow) => {
                const duration = (
                  (new Date(flow.endTs).getTime() - new Date(flow.startTs).getTime()) /
                  1000
                ).toFixed(2);
                const startTime = new Date(flow.startTs).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                });

                return (
                  <tr key={flow.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4 font-semibold text-gray-900">{flow.flowKey}</td>
                    <td className="py-3 px-4 text-gray-700">{flow.appName}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          flow.status === 'OK'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {flow.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{duration}s</td>
                    <td className="py-3 px-4 text-gray-700">{startTime}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

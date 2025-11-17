import { Flow } from '../types';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface QueriesJsonViewProps {
  flow: Flow;
}

export function QueriesJsonView({ flow }: QueriesJsonViewProps) {
  const [copied, setCopied] = useState(false);

  const queries = flow.events
    .filter((event) => event.sql !== null)
    .map((event) => ({
      ts: event.ts,
      label: event.label,
      sql: event.sql,
      isError: event.isError,
      ...(event.errorCode && { errorCode: event.errorCode }),
      ...(event.errorMessage && { errorMessage: event.errorMessage })
    }));

  const jsonData = {
    flowKey: flow.flowKey,
    status: flow.status,
    queries
  };

  const jsonString = JSON.stringify(jsonData, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Database Queries (JSON)</h3>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {copied ? (
            <>
              <Check size={16} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={16} />
              Copy JSON
            </>
          )}
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
        <pre className="text-sm text-green-400 font-mono">{jsonString}</pre>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>
          This JSON contains all database queries executed during this flow. Use this data for
          debugging, auditing, or integration with external monitoring tools.
        </p>
      </div>
    </div>
  );
}

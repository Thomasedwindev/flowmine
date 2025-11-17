import { Flow, FlowEvent } from '../types';

interface SequenceViewProps {
  flow: Flow;
}

interface SequenceStep {
  from: string;
  to: string;
  label: string;
  isError: boolean;
}

export function SequenceView({ flow }: SequenceViewProps) {
  const steps: SequenceStep[] = [];

  flow.events.forEach((event, index) => {
    if (event.layer === 'UI' && event.type === 'ACTION') {
      if (index === 0) {
        steps.push({
          from: 'User',
          to: 'UI',
          label: event.label,
          isError: event.isError
        });
      } else {
        steps.push({
          from: 'Service',
          to: 'UI',
          label: event.label,
          isError: event.isError
        });
      }
    } else if (event.layer === 'SERVICE') {
      const prevEvent = flow.events[index - 1];
      if (prevEvent && prevEvent.layer === 'UI') {
        steps.push({
          from: 'UI',
          to: 'Service',
          label: event.label,
          isError: event.isError
        });
      } else if (event.isError) {
        steps.push({
          from: 'Database',
          to: 'Service',
          label: event.label,
          isError: event.isError
        });
      } else {
        steps.push({
          from: 'Service',
          to: 'Service',
          label: event.label,
          isError: event.isError
        });
      }
    } else if (event.layer === 'DB') {
      steps.push({
        from: 'Service',
        to: 'Database',
        label: event.label.substring(0, 60) + (event.label.length > 60 ? '...' : ''),
        isError: event.isError
      });
    }
  });

  const actors = ['User', 'UI', 'Service', 'Database'];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 overflow-x-auto">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Sequence Diagram</h3>

      <div className="relative" style={{ minWidth: '800px' }}>
        <div className="flex justify-around mb-8">
          {actors.map((actor) => (
            <div key={actor} className="flex flex-col items-center" style={{ width: '150px' }}>
              <div className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
                {actor}
              </div>
              <div className="w-0.5 bg-gray-300 h-full absolute" style={{ top: '50px' }}></div>
            </div>
          ))}
        </div>

        <div className="relative" style={{ minHeight: `${steps.length * 80}px` }}>
          {steps.map((step, index) => {
            const fromIndex = actors.indexOf(step.from);
            const toIndex = actors.indexOf(step.to);
            const leftPos = Math.min(fromIndex, toIndex) * 25 + 12.5;
            const width = Math.abs(toIndex - fromIndex) * 25;
            const direction = toIndex > fromIndex ? 'right' : 'left';

            return (
              <div
                key={index}
                className="absolute"
                style={{
                  top: `${index * 80 + 60}px`,
                  left: `${leftPos}%`,
                  width: `${width}%`
                }}
              >
                <div className="relative">
                  <div
                    className={`h-0.5 ${
                      step.isError ? 'bg-red-500' : 'bg-gray-600'
                    }`}
                    style={{ width: '100%' }}
                  ></div>
                  <div
                    className={`absolute ${
                      direction === 'right' ? 'right-0' : 'left-0'
                    } top-0 transform -translate-y-1/2`}
                  >
                    <div
                      className={`w-0 h-0 border-t-4 border-b-4 ${
                        step.isError ? 'border-red-500' : 'border-gray-600'
                      } ${
                        direction === 'right'
                          ? 'border-l-8 border-l-' + (step.isError ? 'red-500' : 'gray-600')
                          : 'border-r-8 border-r-' + (step.isError ? 'red-500' : 'gray-600')
                      } border-t-transparent border-b-transparent`}
                    ></div>
                  </div>
                  <div
                    className={`absolute left-1/2 transform -translate-x-1/2 -top-6 text-xs px-2 py-1 rounded whitespace-nowrap ${
                      step.isError
                        ? 'bg-red-100 text-red-900 border border-red-300'
                        : 'bg-gray-100 text-gray-900 border border-gray-300'
                    }`}
                    style={{ maxWidth: '400px' }}
                  >
                    {step.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

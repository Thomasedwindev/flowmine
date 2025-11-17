export type FlowStatus = 'OK' | 'ERROR';
export type EventLayer = 'UI' | 'SERVICE' | 'DB' | 'UNKNOWN';
export type EventType = 'ACTION' | 'CALL' | 'QUERY' | 'ERROR';

export interface FlowEvent {
  id: string;
  ts: string;
  layer: EventLayer;
  actor: string;
  type: EventType;
  label: string;
  sql: string | null;
  isError: boolean;
  errorCode?: string;
  errorMessage?: string;
}

export interface Flow {
  id: string;
  flowKey: string;
  appName: string;
  machine: string;
  status: FlowStatus;
  startTs: string;
  endTs: string;
  errorSummary: string | null;
  events: FlowEvent[];
}

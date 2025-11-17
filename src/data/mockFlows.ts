import { Flow } from '../types';

export const mockFlows: Flow[] = [
  {
    id: "F-RTT-001",
    flowKey: "RTT123",
    appName: "POS_RTT",
    machine: "PC-IGR-01",
    status: "ERROR",
    startTs: "2025-11-17T09:15:20.123",
    endTs: "2025-11-17T09:15:26.845",
    errorSummary: "Deadlock on table MSTRAN",
    events: [
      {
        id: "E1",
        ts: "2025-11-17T09:15:20.123",
        layer: "UI",
        actor: "POS_RTT (UI)",
        type: "ACTION",
        label: "User klik 'Simpan RTT'",
        sql: null,
        isError: false
      },
      {
        id: "E2",
        ts: "2025-11-17T09:15:21.001",
        layer: "SERVICE",
        actor: "RTTService",
        type: "CALL",
        label: "Validasi draft RTT",
        sql: null,
        isError: false
      },
      {
        id: "E3",
        ts: "2025-11-17T09:15:22.430",
        layer: "DB",
        actor: "MySQL",
        type: "QUERY",
        label: "SELECT * FROM DRAFT_RTT WHERE DOCNO = 'RTT123'",
        sql: "SELECT * FROM DRAFT_RTT WHERE DOCNO = 'RTT123';",
        isError: false
      },
      {
        id: "E4",
        ts: "2025-11-17T09:15:23.500",
        layer: "DB",
        actor: "MySQL",
        type: "QUERY",
        label: "INSERT INTO MSTRAN(DOCNO, AMOUNT, STATUS) VALUES('RTT123', 150000, 'PENDING');",
        sql: "INSERT INTO MSTRAN(DOCNO, AMOUNT, STATUS) VALUES('RTT123', 150000, 'PENDING');",
        isError: false
      },
      {
        id: "E5",
        ts: "2025-11-17T09:15:25.200",
        layer: "DB",
        actor: "MySQL",
        type: "QUERY",
        label: "UPDATE WTRAN SET STATUS='COMPLETED' WHERE DOCNO='RTT123'",
        sql: "UPDATE WTRAN SET STATUS='COMPLETED' WHERE DOCNO='RTT123';",
        isError: true,
        errorCode: "1213",
        errorMessage: "Deadlock found when trying to get lock; try restarting transaction"
      },
      {
        id: "E6",
        ts: "2025-11-17T09:15:26.845",
        layer: "SERVICE",
        actor: "RTTService",
        type: "ERROR",
        label: "Kirim error ke UI",
        sql: null,
        isError: true
      }
    ]
  },
  {
    id: "F-RTT-002",
    flowKey: "RTT124",
    appName: "POS_RTT",
    machine: "PC-IGR-01",
    status: "OK",
    startTs: "2025-11-17T09:20:15.300",
    endTs: "2025-11-17T09:20:18.650",
    errorSummary: null,
    events: [
      {
        id: "E1",
        ts: "2025-11-17T09:20:15.300",
        layer: "UI",
        actor: "POS_RTT (UI)",
        type: "ACTION",
        label: "User klik 'Simpan RTT'",
        sql: null,
        isError: false
      },
      {
        id: "E2",
        ts: "2025-11-17T09:20:16.100",
        layer: "SERVICE",
        actor: "RTTService",
        type: "CALL",
        label: "Validasi draft RTT",
        sql: null,
        isError: false
      },
      {
        id: "E3",
        ts: "2025-11-17T09:20:17.200",
        layer: "DB",
        actor: "MySQL",
        type: "QUERY",
        label: "SELECT * FROM DRAFT_RTT WHERE DOCNO = 'RTT124'",
        sql: "SELECT * FROM DRAFT_RTT WHERE DOCNO = 'RTT124';",
        isError: false
      },
      {
        id: "E4",
        ts: "2025-11-17T09:20:17.800",
        layer: "DB",
        actor: "MySQL",
        type: "QUERY",
        label: "INSERT INTO MSTRAN(DOCNO, AMOUNT, STATUS) VALUES('RTT124', 250000, 'PENDING');",
        sql: "INSERT INTO MSTRAN(DOCNO, AMOUNT, STATUS) VALUES('RTT124', 250000, 'PENDING');",
        isError: false
      },
      {
        id: "E5",
        ts: "2025-11-17T09:20:18.400",
        layer: "DB",
        actor: "MySQL",
        type: "QUERY",
        label: "UPDATE WTRAN SET STATUS='COMPLETED' WHERE DOCNO='RTT124'",
        sql: "UPDATE WTRAN SET STATUS='COMPLETED' WHERE DOCNO='RTT124';",
        isError: false
      },
      {
        id: "E6",
        ts: "2025-11-17T09:20:18.650",
        layer: "SERVICE",
        actor: "RTTService",
        type: "CALL",
        label: "Return success ke UI",
        sql: null,
        isError: false
      }
    ]
  },
  {
    id: "F-INV-003",
    flowKey: "INV2025-001",
    appName: "Inventory_Manager",
    machine: "PC-WHS-05",
    status: "OK",
    startTs: "2025-11-17T10:05:10.000",
    endTs: "2025-11-17T10:05:14.820",
    errorSummary: null,
    events: [
      {
        id: "E1",
        ts: "2025-11-17T10:05:10.000",
        layer: "UI",
        actor: "Inventory_Manager (UI)",
        type: "ACTION",
        label: "User submit stock adjustment",
        sql: null,
        isError: false
      },
      {
        id: "E2",
        ts: "2025-11-17T10:05:10.500",
        layer: "SERVICE",
        actor: "InventoryService",
        type: "CALL",
        label: "Check item availability",
        sql: null,
        isError: false
      },
      {
        id: "E3",
        ts: "2025-11-17T10:05:11.200",
        layer: "DB",
        actor: "PostgreSQL",
        type: "QUERY",
        label: "SELECT * FROM items WHERE item_code = 'ITM-001'",
        sql: "SELECT * FROM items WHERE item_code = 'ITM-001';",
        isError: false
      },
      {
        id: "E4",
        ts: "2025-11-17T10:05:12.000",
        layer: "SERVICE",
        actor: "InventoryService",
        type: "CALL",
        label: "Calculate new stock quantity",
        sql: null,
        isError: false
      },
      {
        id: "E5",
        ts: "2025-11-17T10:05:12.800",
        layer: "DB",
        actor: "PostgreSQL",
        type: "QUERY",
        label: "UPDATE items SET quantity = quantity + 50 WHERE item_code = 'ITM-001'",
        sql: "UPDATE items SET quantity = quantity + 50 WHERE item_code = 'ITM-001';",
        isError: false
      },
      {
        id: "E6",
        ts: "2025-11-17T10:05:13.500",
        layer: "DB",
        actor: "PostgreSQL",
        type: "QUERY",
        label: "INSERT INTO stock_history(item_code, adjustment, reason) VALUES('ITM-001', 50, 'Restock')",
        sql: "INSERT INTO stock_history(item_code, adjustment, reason) VALUES('ITM-001', 50, 'Restock');",
        isError: false
      },
      {
        id: "E7",
        ts: "2025-11-17T10:05:14.200",
        layer: "SERVICE",
        actor: "InventoryService",
        type: "CALL",
        label: "Log audit trail",
        sql: null,
        isError: false
      },
      {
        id: "E8",
        ts: "2025-11-17T10:05:14.820",
        layer: "UI",
        actor: "Inventory_Manager (UI)",
        type: "ACTION",
        label: "Display success message",
        sql: null,
        isError: false
      }
    ]
  }
];

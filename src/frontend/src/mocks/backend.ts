import { 
  CRPhase,
  Color,
  PeriodType,
  RoundPhase,
  Size,
  TxKind,
 } from "../backend";
import type { backendInterface } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

export const mockBackend: backendInterface = {
  adminLogin: async () => ({ __kind__: "ok", ok: "mock-admin-token" }),
  isAdminToken: async () => true,
  adminAddBalance: async () => ({ __kind__: "ok", ok: null }),
  adminApproveDeposit: async () => ({ __kind__: "ok", ok: null }),
  adminClearManualResult: async () => ({ __kind__: "ok", ok: null }),
  adminGetDepositRequests: async () => ({ __kind__: "ok", ok: [] }),
  adminRejectDeposit: async () => ({ __kind__: "ok", ok: null }),
  adminSetDepositSettings: async () => ({ __kind__: "ok", ok: null }),
  adminSetManualResult: async () => ({ __kind__: "ok", ok: null }),
  adminSetPaymentQR: async () => ({ __kind__: "ok", ok: null }),
  adminSetWithdrawalSettings: async () => ({ __kind__: "ok", ok: null }),

  deposit: async () => ({ __kind__: "ok", ok: BigInt(100) }),

  getMyDepositRequests: async () => ({ __kind__: "ok", ok: [] }),

  getPaymentQR: async () => "data:image/png;base64,iVBORw0KGgo=",

  submitDepositRequest: async () => ({ __kind__: "ok", ok: BigInt(1) }),

  getBalance: async () => ({ __kind__: "ok", ok: BigInt(25000) }),

  getCurrentPeriod: async (periodType: PeriodType) => ({
    startTime: now - BigInt(30_000_000_000),
    result: undefined,
    periodType,
    endTime: now + BigInt(60_000_000_000),
    hasResult: false,
    periodNumber: BigInt(20240001),
  }),

  getDepositSettings: async () => ({
    maxAmount: BigInt(100000),
    minAmount: BigInt(100),
    enabled: true,
  }),

  getMyBets: async () => ({
    __kind__: "ok",
    ok: [
      {
        id: BigInt(1),
        won: true,
        periodType: PeriodType.min1,
        settled: true,
        userId: BigInt(1001),
        target: { __kind__: "color", color: Color.green },
        placedAt: now - BigInt(120_000_000_000),
        periodNumber: BigInt(20240000),
        amount: BigInt(500),
        payout: BigInt(1000),
      },
      {
        id: BigInt(2),
        won: false,
        periodType: PeriodType.min1,
        settled: true,
        userId: BigInt(1001),
        target: { __kind__: "color", color: Color.red },
        placedAt: now - BigInt(240_000_000_000),
        periodNumber: BigInt(20239999),
        amount: BigInt(200),
        payout: BigInt(0),
      },
    ],
  }),

  getPeriodHistory: async () => [
    {
      startTime: now - BigInt(120_000_000_000),
      result: { color: Color.green, size: Size.small, number: BigInt(4) },
      periodType: PeriodType.min1,
      endTime: now - BigInt(60_000_000_000),
      hasResult: true,
      periodNumber: BigInt(20240000),
    },
    {
      startTime: now - BigInt(240_000_000_000),
      result: { color: Color.red, size: Size.big, number: BigInt(8) },
      periodType: PeriodType.min1,
      endTime: now - BigInt(180_000_000_000),
      hasResult: true,
      periodNumber: BigInt(20239999),
    },
    {
      startTime: now - BigInt(360_000_000_000),
      result: { color: Color.violet, size: Size.small, number: BigInt(0) },
      periodType: PeriodType.min1,
      endTime: now - BigInt(300_000_000_000),
      hasResult: true,
      periodNumber: BigInt(20239998),
    },
  ],

  getProfile: async () => ({
    id: BigInt(1001),
    balance: BigInt(25000),
    createdAt: now - BigInt(30 * 24 * 60 * 60 * 1_000_000_000),
    isAdmin: false,
    phone: "9876543210",
  }),

  getTransactions: async () => ({
    __kind__: "ok",
    ok: [
      {
        id: BigInt(1),
        userId: BigInt(1001),
        kind: TxKind.deposit,
        note: "Deposit via UPI",
        createdAt: now - BigInt(2 * 24 * 60 * 60 * 1_000_000_000),
        amount: BigInt(5000),
      },
      {
        id: BigInt(2),
        userId: BigInt(1001),
        kind: TxKind.betWon,
        note: "WinGo win",
        createdAt: now - BigInt(1 * 24 * 60 * 60 * 1_000_000_000),
        amount: BigInt(1000),
      },
    ],
  }),

  getUserById: async () => ({
    __kind__: "ok",
    ok: {
      id: BigInt(1001),
      balance: BigInt(25000),
      createdAt: now,
      isAdmin: false,
      phone: "9876543210",
    },
  }),

  getWithdrawalSettings: async () => ({
    maxAmount: BigInt(50000),
    minAmount: BigInt(500),
    enabled: true,
  }),

  listUsers: async () => ({
    __kind__: "ok",
    ok: [
      {
        id: BigInt(1001),
        balance: BigInt(25000),
        createdAt: now,
        isAdmin: false,
        phone: "9876543210",
      },
    ],
  }),

  login: async () => ({
    __kind__: "ok",
    ok: {
      token: "mock-token-abc123",
      user: {
        id: BigInt(1001),
        balance: BigInt(25000),
        createdAt: now,
        isAdmin: false,
        phone: "9876543210",
      },
    },
  }),

  placeBet: async () => ({ __kind__: "ok", ok: BigInt(2) }),

  register: async () => ({
    __kind__: "ok",
    ok: {
      id: BigInt(1001),
      balance: BigInt(25000),
      createdAt: now,
      isAdmin: false,
      phone: "9876543210",
    },
  }),

  settlePeriods: async () => BigInt(0),

  withdraw: async () => ({ __kind__: "ok", ok: BigInt(500) }),

  // ── Aviator stubs ────────────────────────────────────────────────────────
  getAviatorRound: async () => ({
    id: BigInt(1),
    startTime: now,
    crashPoint: undefined,
    phase: RoundPhase.waiting,
    crashTime: undefined,
  }),

  getAviatorHistory: async () => [
    { id: BigInt(1), startTime: now - BigInt(120_000_000_000), crashPoint: BigInt(243), crashTime: now - BigInt(60_000_000_000) },
    { id: BigInt(2), startTime: now - BigInt(240_000_000_000), crashPoint: BigInt(115), crashTime: now - BigInt(180_000_000_000) },
    { id: BigInt(3), startTime: now - BigInt(360_000_000_000), crashPoint: BigInt(872), crashTime: now - BigInt(300_000_000_000) },
    { id: BigInt(4), startTime: now - BigInt(480_000_000_000), crashPoint: BigInt(198), crashTime: now - BigInt(420_000_000_000) },
  ],

  placeAviatorBet: async () => ({ __kind__: "ok", ok: BigInt(10) }),

  cashOutAviator: async () => ({ __kind__: "ok", ok: BigInt(250) }),

  aviatorStartRound: async () => ({ __kind__: "ok", ok: BigInt(2) }),

  aviatorCrashRound: async () => ({ __kind__: "ok", ok: null }),

  aviatorSetOverride: async () => ({ __kind__: "ok", ok: null }),

  aviatorClearOverride: async () => ({ __kind__: "ok", ok: null }),

  getMyAviatorBets: async () => ({ __kind__: "ok", ok: [] }),

  // ── Chicken Road stubs ───────────────────────────────────────────────────
  getChickenRoadRound: async () => ({
    id: BigInt(1),
    startTime: now,
    endTime: undefined,
    obstacleLanes: undefined,
    totalLanes: BigInt(10),
    phase: CRPhase.waiting,
  }),

  getChickenRoadHistory: async () => [
    { id: BigInt(1), startTime: now - BigInt(120_000_000_000), endTime: now - BigInt(60_000_000_000), obstacleLanes: [BigInt(3), BigInt(7)], totalLanes: BigInt(10) },
    { id: BigInt(2), startTime: now - BigInt(240_000_000_000), endTime: now - BigInt(180_000_000_000), obstacleLanes: [BigInt(2), BigInt(5), BigInt(9)], totalLanes: BigInt(10) },
  ],

  placeChickenRoadBet: async () => ({ __kind__: "ok", ok: BigInt(20) }),

  chickenRoadHop: async () => ({ __kind__: "safe", safe: BigInt(1) }),

  cashOutChickenRoad: async () => ({ __kind__: "ok", ok: BigInt(300) }),

  crStartRound: async () => ({ __kind__: "ok", ok: BigInt(2) }),

  crEndRound: async () => ({ __kind__: "ok", ok: null }),

  crSetObstacleOverride: async () => ({ __kind__: "ok", ok: null }),

  crClearObstacleOverride: async () => ({ __kind__: "ok", ok: null }),

  getMyChickenRoadBets: async () => ({ __kind__: "ok", ok: [] }),
};

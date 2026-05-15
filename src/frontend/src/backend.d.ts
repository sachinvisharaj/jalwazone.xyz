import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface UserPublic {
    id: UserId;
    balance: bigint;
    createdAt: Timestamp;
    isAdmin: boolean;
    phone: string;
}
export interface ManualOverrideRequest {
    result: WinGoResult;
    periodType: PeriodType;
    periodNumber: bigint;
}
export interface Transaction {
    id: bigint;
    userId: UserId;
    kind: TxKind;
    note: string;
    createdAt: Timestamp;
    amount: bigint;
}
export interface AviatorBet {
    id: bigint;
    won?: boolean;
    cashOutMultiplier?: bigint;
    settled: boolean;
    userId: UserId;
    roundId: bigint;
    placedAt: Timestamp;
    amount: bigint;
    payout: bigint;
}
export interface RoundPublic {
    id: bigint;
    startTime: Timestamp;
    crashPoint?: bigint;
    phase: RoundPhase;
    crashTime?: Timestamp;
}
export interface BetRequest {
    periodType: PeriodType;
    target: BetTarget;
    periodNumber: bigint;
    amount: bigint;
}
export type BetTarget = {
    __kind__: "color";
    color: Color;
} | {
    __kind__: "size";
    size: Size;
} | {
    __kind__: "number";
    number: bigint;
};
export interface RegisterRequest {
    password: string;
    phone: string;
}
export interface DepositRequest {
    id: bigint;
    status: DepositStatus;
    userId: UserId;
    createdAt: Timestamp;
    adminNote?: string;
    updatedAt: Timestamp;
    utrNumber: string;
    amount: bigint;
}
export type BetResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface WinGoResult {
    color: Color;
    size: Size;
    number: bigint;
}
export interface WithdrawalSettings {
    maxAmount: bigint;
    minAmount: bigint;
    enabled: boolean;
}
export interface RoundSummary {
    id: bigint;
    startTime: Timestamp;
    crashPoint: bigint;
    crashTime?: Timestamp;
}
export type AuthResult = {
    __kind__: "ok";
    ok: UserPublic;
} | {
    __kind__: "err";
    err: string;
};
export interface LoginRequest {
    password: string;
    phone: string;
}
export interface Bet {
    id: bigint;
    won?: boolean;
    periodType: PeriodType;
    settled: boolean;
    userId: UserId;
    target: BetTarget;
    placedAt: Timestamp;
    periodNumber: bigint;
    amount: bigint;
    payout: bigint;
}
export interface AviatorBetRequest {
    amount: bigint;
}
export interface DepositSettings {
    maxAmount: bigint;
    minAmount: bigint;
    enabled: boolean;
}
export interface CashOutRequest {
    multiplierX100: bigint;
    betId: bigint;
}
export interface CRRoundPublic {
    id: bigint;
    startTime: Timestamp;
    endTime?: Timestamp;
    obstacleLanes?: Array<bigint>;
    totalLanes: bigint;
    phase: CRPhase;
}
export interface CRHopRequest {
    betId: bigint;
}
export interface CRBetRequest {
    amount: bigint;
}
export type UserId = bigint;
export interface PeriodState {
    startTime: Timestamp;
    result?: WinGoResult;
    periodType: PeriodType;
    endTime: Timestamp;
    hasResult: boolean;
    periodNumber: bigint;
}
export type CRHopResult = {
    __kind__: "err";
    err: string;
} | {
    __kind__: "safe";
    safe: bigint;
} | {
    __kind__: "crashed";
    crashed: bigint;
} | {
    __kind__: "cashedOut";
    cashedOut: bigint;
};
export interface CRBet {
    id: bigint;
    won?: boolean;
    settled: boolean;
    userId: UserId;
    cashOutLane?: bigint;
    currentLane: bigint;
    roundId: bigint;
    placedAt: Timestamp;
    amount: bigint;
    cashedOut: boolean;
    payout: bigint;
}
export type WalletResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface CRRoundSummary {
    id: bigint;
    startTime: Timestamp;
    endTime?: Timestamp;
    obstacleLanes: Array<bigint>;
    totalLanes: bigint;
}
export type CRResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export type AviatorResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export enum CRPhase {
    active = "active",
    ended = "ended",
    waiting = "waiting"
}
export enum Color {
    red = "red",
    green = "green",
    violet = "violet"
}
export enum DepositStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum PeriodType {
    min1 = "min1",
    min3 = "min3",
    min5 = "min5",
    sec30 = "sec30"
}
export enum RoundPhase {
    flying = "flying",
    crashed = "crashed",
    waiting = "waiting"
}
export enum Size {
    big = "big",
    small = "small"
}
export enum TxKind {
    betLost = "betLost",
    deposit = "deposit",
    betPlaced = "betPlaced",
    withdrawal = "withdrawal",
    betWon = "betWon",
    adminCredit = "adminCredit"
}
export interface backendInterface {
    adminAddBalance(adminToken: string, userId: UserId, amount: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminApproveDeposit(adminToken: string, requestId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminClearManualResult(adminToken: string, periodType: PeriodType, periodNumber: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminGetDepositRequests(adminToken: string): Promise<{
        __kind__: "ok";
        ok: Array<DepositRequest>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminLogin(password: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminRejectDeposit(adminToken: string, requestId: bigint, reason: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminSetDepositSettings(adminToken: string, settings: DepositSettings): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminSetManualResult(adminToken: string, req: ManualOverrideRequest): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminSetPaymentQR(adminToken: string, qrData: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminSetWithdrawalSettings(adminToken: string, settings: WithdrawalSettings): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    aviatorClearOverride(adminToken: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    aviatorCrashRound(adminToken: string, finalMultiplierX100: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    aviatorSetOverride(adminToken: string, crashPointX100: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    aviatorStartRound(adminToken: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    cashOutAviator(token: string, req: CashOutRequest): Promise<AviatorResult>;
    cashOutChickenRoad(token: string, betId: bigint): Promise<CRResult>;
    chickenRoadHop(token: string, req: CRHopRequest): Promise<CRHopResult>;
    crClearObstacleOverride(adminToken: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    crEndRound(adminToken: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    crSetObstacleOverride(adminToken: string, obstacleLanes: Array<bigint>): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    crStartRound(adminToken: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deposit(token: string, amount: bigint): Promise<WalletResult>;
    getAviatorHistory(count: bigint): Promise<Array<RoundSummary>>;
    getAviatorRound(): Promise<RoundPublic | null>;
    getBalance(token: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getChickenRoadHistory(count: bigint): Promise<Array<CRRoundSummary>>;
    getChickenRoadRound(): Promise<CRRoundPublic | null>;
    getCurrentPeriod(periodType: PeriodType): Promise<PeriodState>;
    getDepositSettings(): Promise<DepositSettings>;
    getMyAviatorBets(token: string): Promise<{
        __kind__: "ok";
        ok: Array<AviatorBet>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getMyBets(token: string, periodType: PeriodType | null): Promise<{
        __kind__: "ok";
        ok: Array<Bet>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getMyChickenRoadBets(token: string): Promise<{
        __kind__: "ok";
        ok: Array<CRBet>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getMyDepositRequests(token: string): Promise<{
        __kind__: "ok";
        ok: Array<DepositRequest>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getPaymentQR(): Promise<string>;
    getPeriodHistory(periodType: PeriodType, count: bigint): Promise<Array<PeriodState>>;
    getProfile(token: string): Promise<UserPublic | null>;
    getTransactions(token: string): Promise<{
        __kind__: "ok";
        ok: Array<Transaction>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getUserById(adminToken: string, userId: bigint): Promise<{
        __kind__: "ok";
        ok: UserPublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getWithdrawalSettings(): Promise<WithdrawalSettings>;
    isAdminToken(token: string): Promise<boolean>;
    listUsers(adminToken: string): Promise<{
        __kind__: "ok";
        ok: Array<UserPublic>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    login(req: LoginRequest): Promise<{
        __kind__: "ok";
        ok: {
            token: string;
            user: UserPublic;
        };
    } | {
        __kind__: "err";
        err: string;
    }>;
    placeAviatorBet(token: string, req: AviatorBetRequest): Promise<AviatorResult>;
    placeBet(token: string, req: BetRequest): Promise<BetResult>;
    placeChickenRoadBet(token: string, req: CRBetRequest): Promise<CRResult>;
    register(req: RegisterRequest): Promise<AuthResult>;
    settlePeriods(): Promise<bigint>;
    submitDepositRequest(token: string, amount: bigint, utrNumber: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    withdraw(token: string, amount: bigint): Promise<WalletResult>;
}

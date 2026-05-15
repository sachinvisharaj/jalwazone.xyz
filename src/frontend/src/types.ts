export type {
  UserPublic,
  Bet,
  BetRequest,
  BetTarget,
  PeriodState,
  WinGoResult,
  DepositSettings,
  WithdrawalSettings,
  Transaction,
  ManualOverrideRequest,
  DepositRequest,
} from "./backend.d";
export { Color, DepositStatus, PeriodType, Size, TxKind } from "./backend.d";

export interface AuthSession {
  token: string;
  user: UserPublic;
}

export type { UserPublic as User } from "./backend.d";

// Re-export for convenience
export type ColorType = "green" | "red" | "violet";
export type SizeType = "big" | "small";

export interface BetSelection {
  type: "color" | "number" | "size";
  value: string | number;
}

export interface WinGoTab {
  periodType: PeriodType;
  label: string;
  duration: number; // seconds
}

import type { UserPublic } from "./backend.d";
import type { PeriodType } from "./backend.d";

import { createActor } from "@/backend";
import type {
  BetRequest,
  DepositRequest,
  DepositSettings,
  ManualOverrideRequest,
  PeriodType,
  WithdrawalSettings,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "./useAuthStore";
import { useWalletStore } from "./useWalletStore";

export function useBackendActor() {
  return useActor(createActor);
}

/** Auth */
export function useLogin() {
  const { actor } = useBackendActor();
  const setAuth = useAuthStore((s) => s.setAuth);
  const setBalance = useWalletStore((s) => s.setBalance);
  return useMutation({
    mutationFn: async ({
      phone,
      password,
    }: { phone: string; password: string }) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.login({ phone, password });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      setBalance(data.user.balance);
    },
  });
}

export function useRegister() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async ({
      phone,
      password,
    }: { phone: string; password: string }) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.register({ phone, password });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
  });
}

/** Balance */
export function useBalance() {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const setBalance = useWalletStore((s) => s.setBalance);
  return useQuery({
    queryKey: ["balance", token],
    queryFn: async () => {
      if (!actor || !token) return 0n;
      const res = await actor.getBalance(token);
      if (res.__kind__ === "err") throw new Error(res.err);
      setBalance(res.ok);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
    refetchInterval: 15000,
  });
}

/** WinGo */
export function useCurrentPeriod(periodType: PeriodType) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["currentPeriod", periodType],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCurrentPeriod(periodType);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 2000,
  });
}

export function usePeriodHistory(periodType: PeriodType, count = 10n) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["periodHistory", periodType, count.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPeriodHistory(periodType, count);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}

export function usePlaceBet() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: BetRequest) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.placeBet(token, req);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["balance"] });
      queryClient.invalidateQueries({ queryKey: ["myBets"] });
    },
  });
}

export function useMyBets(periodType: PeriodType | null = null) {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  return useQuery({
    queryKey: ["myBets", token, periodType],
    queryFn: async () => {
      if (!actor || !token) return [];
      const res = await actor.getMyBets(token, periodType);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
  });
}

/** Wallet */
export function useDeposit() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (amount: bigint) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.deposit(token, amount);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["balance"] }),
  });
}

export function useWithdraw() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (amount: bigint) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.withdraw(token, amount);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["balance"] }),
  });
}

export function useDepositSettings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["depositSettings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDepositSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWithdrawalSettings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["withdrawalSettings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWithdrawalSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTransactions() {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  return useQuery({
    queryKey: ["transactions", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const res = await actor.getTransactions(token);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
  });
}

/** Admin */
export function useAdminSetDepositSettings() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings: DepositSettings) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminSetDepositSettings(adminToken, settings);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["depositSettings"] }),
  });
}

export function useAdminSetWithdrawalSettings() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings: WithdrawalSettings) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminSetWithdrawalSettings(adminToken, settings);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["withdrawalSettings"] }),
  });
}

export function useAdminSetManualResult() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: ManualOverrideRequest) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminSetManualResult(adminToken, req);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["currentPeriod"] }),
  });
}

export function useAdminClearManualResult() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      periodType,
      periodNumber,
    }: { periodType: PeriodType; periodNumber: bigint }) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminClearManualResult(
        adminToken,
        periodType,
        periodNumber,
      );
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["currentPeriod"] }),
  });
}

export function useAviatorSetOverride() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (crashPointX100: bigint) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.aviatorSetOverride(adminToken, crashPointX100);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
  });
}

export function useAviatorClearOverride() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async () => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.aviatorClearOverride(adminToken);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
  });
}

export function useCRSetObstacleOverride() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (obstacleLanes: Array<bigint>) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.crSetObstacleOverride(adminToken, obstacleLanes);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
  });
}

export function useCRClearObstacleOverride() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async () => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.crClearObstacleOverride(adminToken);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
  });
}

export function useListUsers() {
  const { actor, isFetching } = useBackendActor();
  const adminToken = localStorage.getItem("jalwa_admin_token") || "";
  return useQuery({
    queryKey: ["listUsers", adminToken],
    queryFn: async () => {
      if (!actor || !adminToken) return [];
      const res = await actor.listUsers(adminToken);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!adminToken,
  });
}

/** Payment QR */
export function useGetPaymentQR() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["paymentQR"],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getPaymentQR();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminSetPaymentQR() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (qrData: string) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminSetPaymentQR(adminToken, qrData);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["paymentQR"] }),
  });
}

/** Deposit Requests */
export function useSubmitDepositRequest() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      amount,
      utrNumber,
    }: { amount: bigint; utrNumber: string }) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.submitDepositRequest(token, amount, utrNumber);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myDepositRequests"] });
    },
  });
}

export function useMyDepositRequests() {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  return useQuery<DepositRequest[]>({
    queryKey: ["myDepositRequests", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const res = await actor.getMyDepositRequests(token);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
    refetchInterval: 15000,
  });
}

export function useAdminGetDepositRequests() {
  const { actor, isFetching } = useBackendActor();
  const adminToken = localStorage.getItem("jalwa_admin_token") || "";
  return useQuery<DepositRequest[]>({
    queryKey: ["adminDepositRequests", adminToken],
    queryFn: async () => {
      if (!actor || !adminToken) return [];
      const res = await actor.adminGetDepositRequests(adminToken);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!adminToken,
    refetchInterval: 15000,
  });
}

export function useAdminApproveDeposit() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestId: bigint) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminApproveDeposit(adminToken, requestId);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminDepositRequests"] });
      queryClient.invalidateQueries({ queryKey: ["listUsers"] });
    },
  });
}

export function useAdminRejectDeposit() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      requestId,
      reason,
    }: { requestId: bigint; reason: string }) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminRejectDeposit(adminToken, requestId, reason);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminDepositRequests"] });
    },
  });
}

export function useAdminAddBalance() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      amount,
    }: { userId: bigint; amount: bigint }) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminAddBalance(adminToken, userId, amount);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listUsers"] });
    },
  });
}

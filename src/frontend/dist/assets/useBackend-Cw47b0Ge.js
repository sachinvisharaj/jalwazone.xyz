import { u as useMutation, b as useActor, a as useQuery, d as createActor } from "./backend-OFuDyh-f.js";
import { a as useAuthStore, d as useQueryClient } from "./index-BXekjxEf.js";
import { u as useWalletStore } from "./useWalletStore-BKbV-5K8.js";
function useBackendActor() {
  return useActor(createActor);
}
function useLogin() {
  const { actor } = useBackendActor();
  const setAuth = useAuthStore((s) => s.setAuth);
  const setBalance = useWalletStore((s) => s.setBalance);
  return useMutation({
    mutationFn: async ({
      phone,
      password
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.login({ phone, password });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      setBalance(data.user.balance);
    }
  });
}
function useRegister() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async ({
      phone,
      password
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const res = await actor.register({ phone, password });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    }
  });
}
function useBalance() {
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
    refetchInterval: 15e3
  });
}
function useCurrentPeriod(periodType) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["currentPeriod", periodType],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCurrentPeriod(periodType);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 2e3
  });
}
function usePeriodHistory(periodType, count = 10n) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["periodHistory", periodType, count.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPeriodHistory(periodType, count);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5e3
  });
}
function usePlaceBet() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.placeBet(token, req);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["balance"] });
      queryClient.invalidateQueries({ queryKey: ["myBets"] });
    }
  });
}
function useMyBets(periodType = null) {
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
    enabled: !!actor && !isFetching && !!token
  });
}
function useDeposit() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (amount) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.deposit(token, amount);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["balance"] })
  });
}
function useWithdraw() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (amount) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.withdraw(token, amount);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["balance"] })
  });
}
function useDepositSettings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["depositSettings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDepositSettings();
    },
    enabled: !!actor && !isFetching
  });
}
function useWithdrawalSettings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["withdrawalSettings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWithdrawalSettings();
    },
    enabled: !!actor && !isFetching
  });
}
function useTransactions() {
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
    enabled: !!actor && !isFetching && !!token
  });
}
function useAdminSetDepositSettings() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminSetDepositSettings(adminToken, settings);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["depositSettings"] })
  });
}
function useAdminSetWithdrawalSettings() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminSetWithdrawalSettings(adminToken, settings);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["withdrawalSettings"] })
  });
}
function useAdminSetManualResult() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminSetManualResult(adminToken, req);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["currentPeriod"] })
  });
}
function useAdminClearManualResult() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      periodType,
      periodNumber
    }) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminClearManualResult(
        adminToken,
        periodType,
        periodNumber
      );
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["currentPeriod"] })
  });
}
function useAviatorSetOverride() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (crashPointX100) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.aviatorSetOverride(adminToken, crashPointX100);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    }
  });
}
function useAviatorClearOverride() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async () => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.aviatorClearOverride(adminToken);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    }
  });
}
function useCRSetObstacleOverride() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (obstacleLanes) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.crSetObstacleOverride(adminToken, obstacleLanes);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    }
  });
}
function useCRClearObstacleOverride() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async () => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.crClearObstacleOverride(adminToken);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    }
  });
}
function useListUsers() {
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
    enabled: !!actor && !isFetching && !!adminToken
  });
}
function useGetPaymentQR() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["paymentQR"],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getPaymentQR();
    },
    enabled: !!actor && !isFetching
  });
}
function useAdminSetPaymentQR() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (qrData) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminSetPaymentQR(adminToken, qrData);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["paymentQR"] })
  });
}
function useSubmitDepositRequest() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      amount,
      utrNumber
    }) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.submitDepositRequest(token, amount, utrNumber);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myDepositRequests"] });
    }
  });
}
function useMyDepositRequests() {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  return useQuery({
    queryKey: ["myDepositRequests", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const res = await actor.getMyDepositRequests(token);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
    refetchInterval: 15e3
  });
}
function useAdminGetDepositRequests() {
  const { actor, isFetching } = useBackendActor();
  const adminToken = localStorage.getItem("jalwa_admin_token") || "";
  return useQuery({
    queryKey: ["adminDepositRequests", adminToken],
    queryFn: async () => {
      if (!actor || !adminToken) return [];
      const res = await actor.adminGetDepositRequests(adminToken);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!adminToken,
    refetchInterval: 15e3
  });
}
function useAdminApproveDeposit() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestId) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminApproveDeposit(adminToken, requestId);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminDepositRequests"] });
      queryClient.invalidateQueries({ queryKey: ["listUsers"] });
    }
  });
}
function useAdminRejectDeposit() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      requestId,
      reason
    }) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminRejectDeposit(adminToken, requestId, reason);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminDepositRequests"] });
    }
  });
}
function useAdminAddBalance() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      amount
    }) => {
      const adminToken = localStorage.getItem("jalwa_admin_token") || "";
      if (!actor || !adminToken) throw new Error("Not authenticated as admin");
      const res = await actor.adminAddBalance(adminToken, userId, amount);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listUsers"] });
    }
  });
}
export {
  useAdminApproveDeposit as A,
  useAdminRejectDeposit as B,
  useAdminAddBalance as C,
  useMyDepositRequests as D,
  useRegister as a,
  useBackendActor as b,
  useCurrentPeriod as c,
  usePeriodHistory as d,
  usePlaceBet as e,
  useMyBets as f,
  useBalance as g,
  useTransactions as h,
  useDepositSettings as i,
  useDeposit as j,
  useWithdrawalSettings as k,
  useWithdraw as l,
  useGetPaymentQR as m,
  useSubmitDepositRequest as n,
  useAdminSetDepositSettings as o,
  useAdminSetWithdrawalSettings as p,
  useAdminSetPaymentQR as q,
  useAdminGetDepositRequests as r,
  useAdminSetManualResult as s,
  useAdminClearManualResult as t,
  useLogin as u,
  useAviatorSetOverride as v,
  useAviatorClearOverride as w,
  useCRSetObstacleOverride as x,
  useCRClearObstacleOverride as y,
  useListUsers as z
};

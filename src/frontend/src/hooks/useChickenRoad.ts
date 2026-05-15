import { createActor } from "@/backend";
import type {
  CRBet,
  CRHopResult,
  CRRoundPublic,
  CRRoundSummary,
} from "@/backend";
import { CRPhase } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "./useAuthStore";

function useBackendActor() {
  return useActor(createActor);
}

/** Poll the current Chicken Road round every 500ms */
export function useChickenRoadRound() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<CRRoundPublic | null>({
    queryKey: ["crRound"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getChickenRoadRound();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 500,
  });
}

/** Fetch last N round summaries */
export function useChickenRoadHistory(count = 10n) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<CRRoundSummary[]>({
    queryKey: ["crHistory", count.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getChickenRoadHistory(count);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}

/** Fetch the user's Chicken Road bets */
export function useMyChickenRoadBets() {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  return useQuery<CRBet[]>({
    queryKey: ["myCRBets", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const res = await actor.getMyChickenRoadBets(token);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
    refetchInterval: 3000,
  });
}

/** Place a Chicken Road bet (returns bet id) */
export function usePlaceChickenRoadBet() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const qc = useQueryClient();
  return useMutation<bigint, Error, bigint>({
    mutationFn: async (amount) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.placeChickenRoadBet(token, { amount });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["balance"] });
      qc.invalidateQueries({ queryKey: ["myCRBets"] });
    },
  });
}

/** Hop to next lane */
export function useChickenRoadHop() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const qc = useQueryClient();
  return useMutation<CRHopResult, Error, bigint>({
    mutationFn: async (betId) => {
      if (!actor || !token) throw new Error("Not authenticated");
      return actor.chickenRoadHop(token, { betId });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myCRBets"] });
      qc.invalidateQueries({ queryKey: ["crRound"] });
    },
  });
}

/** Cash out */
export function useCashOutChickenRoad() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const qc = useQueryClient();
  return useMutation<bigint, Error, bigint>({
    mutationFn: async (betId) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.cashOutChickenRoad(token, betId);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["balance"] });
      qc.invalidateQueries({ queryKey: ["myCRBets"] });
    },
  });
}

export { CRPhase };
export type { CRBet, CRHopResult, CRRoundPublic, CRRoundSummary };

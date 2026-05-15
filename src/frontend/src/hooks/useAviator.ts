import { createActor } from "@/backend";
import type {
  AviatorBet,
  RoundPhase,
  RoundPublic,
  RoundSummary,
} from "@/backend";
import { RoundPhase as RoundPhaseEnum } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAuthStore } from "./useAuthStore";
import { useWalletStore } from "./useWalletStore";

function useBackendActor() {
  return useActor(createActor);
}

// ─── Round polling ───────────────────────────────────────────────────────────
export function useAviatorRound() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<RoundPublic | null>({
    queryKey: ["aviatorRound"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAviatorRound();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 500,
  });
}

export function useAviatorHistory() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<RoundSummary[]>({
    queryKey: ["aviatorHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAviatorHistory(20n);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3000,
  });
}

export function useMyAviatorBets() {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  return useQuery<AviatorBet[]>({
    queryKey: ["myAviatorBets", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const res = await actor.getMyAviatorBets(token);
      if (res.__kind__ === "err") return [];
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
    refetchInterval: 2000,
  });
}

export function usePlaceAviatorBet() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (amount: bigint) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.placeAviatorBet(token, { amount });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["balance"] });
      queryClient.invalidateQueries({ queryKey: ["myAviatorBets"] });
    },
  });
}

export function useCashOutAviator() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  const setBalance = useWalletStore((s) => s.setBalance);
  return useMutation({
    mutationFn: async ({
      betId,
      multiplierX100,
    }: { betId: bigint; multiplierX100: bigint }) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.cashOutAviator(token, { betId, multiplierX100 });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: (payout) => {
      setBalance(payout);
      queryClient.invalidateQueries({ queryKey: ["balance"] });
      queryClient.invalidateQueries({ queryKey: ["myAviatorBets"] });
    },
  });
}

// ─── Animated multiplier engine ──────────────────────────────────────────────
export interface AviatorGameState {
  phase: RoundPhase;
  multiplier: number;
  countdown: number;
  crashMultiplier: number | null;
  roundId: bigint | null;
}

export function useAviatorGame() {
  const { data: round } = useAviatorRound();
  const [gameState, setGameState] = useState<AviatorGameState>({
    phase: RoundPhaseEnum.waiting,
    multiplier: 1.0,
    countdown: 5,
    crashMultiplier: null,
    roundId: null,
  });

  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const prevPhaseRef = useRef<RoundPhase>(RoundPhaseEnum.waiting);
  const prevRoundIdRef = useRef<bigint | null>(null);

  // Cancel any running animation
  const cancelAnim = useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  // Start smooth multiplier growth animation
  const startMultiplierAnimation = useCallback(
    (startedAt: number) => {
      cancelAnim();
      const animate = (now: number) => {
        const elapsed = (now - startedAt) / 1000; // seconds
        // Exponential growth: 1.00 → fast increase like real aviator
        const m = Math.exp(0.06 * elapsed);
        setGameState((prev) => ({
          ...prev,
          phase: RoundPhaseEnum.flying,
          multiplier: Math.round(m * 100) / 100,
          crashMultiplier: null,
        }));
        animFrameRef.current = requestAnimationFrame(animate);
      };
      animFrameRef.current = requestAnimationFrame(animate);
    },
    [cancelAnim],
  );

  useEffect(() => {
    if (!round) return;

    const phase = round.phase;
    const roundId = round.id;
    const isNewRound = roundId !== prevRoundIdRef.current;

    // Transition: waiting
    if (phase === RoundPhaseEnum.waiting) {
      if (prevPhaseRef.current !== RoundPhaseEnum.waiting || isNewRound) {
        cancelAnim();
        // Countdown from 5s based on startTime
        const startMs = Number(round.startTime) / 1_000_000;
        const remaining = Math.max(0, Math.ceil((startMs - Date.now()) / 1000));
        setGameState((prev) => ({
          ...prev,
          phase: RoundPhaseEnum.waiting,
          multiplier: 1.0,
          countdown: remaining > 0 ? remaining : 5,
          crashMultiplier: null,
          roundId,
        }));
      }
    }

    // Transition: flying
    if (
      phase === RoundPhaseEnum.flying &&
      (prevPhaseRef.current !== RoundPhaseEnum.flying || isNewRound)
    ) {
      startTimeRef.current = performance.now();
      startMultiplierAnimation(startTimeRef.current);
      setGameState((prev) => ({
        ...prev,
        phase: RoundPhaseEnum.flying,
        crashMultiplier: null,
        roundId,
      }));
    }

    // Transition: crashed
    if (
      phase === RoundPhaseEnum.crashed &&
      prevPhaseRef.current !== RoundPhaseEnum.crashed
    ) {
      cancelAnim();
      const crashMult = round.crashPoint
        ? Number(round.crashPoint) / 100
        : null;
      setGameState((prev) => ({
        ...prev,
        phase: RoundPhaseEnum.crashed,
        crashMultiplier: crashMult,
        roundId,
      }));
    }

    prevPhaseRef.current = phase;
    prevRoundIdRef.current = roundId;
  }, [round, cancelAnim, startMultiplierAnimation]);

  // Countdown timer for waiting phase
  useEffect(() => {
    if (gameState.phase !== RoundPhaseEnum.waiting) return;
    const id = setInterval(() => {
      setGameState((prev) => ({
        ...prev,
        countdown: Math.max(0, prev.countdown - 1),
      }));
    }, 1000);
    return () => clearInterval(id);
  }, [gameState.phase]);

  useEffect(() => {
    return () => cancelAnim();
  }, [cancelAnim]);

  return gameState;
}

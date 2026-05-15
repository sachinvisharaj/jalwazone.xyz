import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminAddBalance,
  useAdminApproveDeposit,
  useAdminClearManualResult,
  useAdminGetDepositRequests,
  useAdminRejectDeposit,
  useAdminSetDepositSettings,
  useAdminSetManualResult,
  useAdminSetPaymentQR,
  useAdminSetWithdrawalSettings,
  useAviatorClearOverride,
  useAviatorSetOverride,
  useBackendActor,
  useCRClearObstacleOverride,
  useCRSetObstacleOverride,
  useCurrentPeriod,
  useDepositSettings,
  useGetPaymentQR,
  useListUsers,
  useWithdrawalSettings,
} from "@/hooks/useBackend";
import { Color, DepositStatus, PeriodType, Size } from "@/types";
import type { DepositRequest, UserPublic } from "@/types";
import {
  Check,
  ClipboardCopy,
  FileCheck,
  Gamepad2,
  QrCode,
  RefreshCw,
  Settings,
  Shield,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

function fmt(n: bigint) {
  return (Number(n) / 100).toFixed(2);
}

// ── Deposit/Withdrawal Settings Section ───────────────────────────────────────
function WalletSettingsSection({
  title,
  icon: Icon,
  useSettingsHook,
  useSaveHook,
  ocidPrefix,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  useSettingsHook: () => {
    data:
      | { minAmount: bigint; maxAmount: bigint; enabled: boolean }
      | null
      | undefined;
    isLoading: boolean;
  };
  useSaveHook: () => {
    mutateAsync: (s: {
      minAmount: bigint;
      maxAmount: bigint;
      enabled: boolean;
    }) => Promise<null | undefined>;
    isPending: boolean;
  };
  ocidPrefix: string;
}) {
  const { data, isLoading } = useSettingsHook();
  const save = useSaveHook();
  const [minAmt, setMinAmt] = useState("");
  const [maxAmt, setMaxAmt] = useState("");
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (data) {
      setMinAmt(String(Number(data.minAmount) / 100));
      setMaxAmt(String(Number(data.maxAmount) / 100));
      setEnabled(data.enabled);
    }
  }, [data]);

  async function handleSave() {
    const min = Number.parseFloat(minAmt);
    const max = Number.parseFloat(maxAmt);
    if (Number.isNaN(min) || Number.isNaN(max) || min < 0 || max < min) {
      toast.error("Invalid min/max values");
      return;
    }
    try {
      await save.mutateAsync({
        minAmount: BigInt(Math.round(min * 100)),
        maxAmount: BigInt(Math.round(max * 100)),
        enabled,
      });
      toast.success(`${title} settings saved!`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-primary/5 border-b border-border/40">
        <Icon className="w-4 h-4 text-primary" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          {title}
        </h3>
        <Badge
          className={`ml-auto text-xs px-2 py-0 border ${
            enabled
              ? "bg-game-green/15 text-game-green border-game-green/30"
              : "bg-destructive/15 text-destructive border-destructive/30"
          }`}
        >
          {enabled ? "Enabled" : "Disabled"}
        </Badge>
      </div>
      <div className="p-4 space-y-3">
        {isLoading ? (
          <div className="space-y-2" data-ocid={`${ocidPrefix}.loading_state`}>
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">
                  Min Amount (₹)
                </Label>
                <Input
                  data-ocid={`${ocidPrefix}.min_input`}
                  type="number"
                  value={minAmt}
                  onChange={(e) => setMinAmt(e.target.value)}
                  className="bg-background border-border h-9 text-sm"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">
                  Max Amount (₹)
                </Label>
                <Input
                  data-ocid={`${ocidPrefix}.max_input`}
                  type="number"
                  value={maxAmt}
                  onChange={(e) => setMaxAmt(e.target.value)}
                  className="bg-background border-border h-9 text-sm"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-sm text-foreground">Enable {title}</Label>
              <Switch
                data-ocid={`${ocidPrefix}.toggle`}
                checked={enabled}
                onCheckedChange={setEnabled}
              />
            </div>
            <Button
              data-ocid={`${ocidPrefix}.save_button`}
              type="button"
              className="w-full bg-primary text-primary-foreground font-semibold h-9 text-sm"
              onClick={handleSave}
              disabled={save.isPending}
            >
              {save.isPending ? "Saving…" : "Save Settings"}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

// ── WinGo Period Card ──────────────────────────────────────────────────────────
function PeriodCard({
  periodType,
  label,
}: { periodType: PeriodType; label: string }) {
  const { data: period } = useCurrentPeriod(periodType);
  const remaining = period
    ? Math.max(
        0,
        Math.floor((Number(period.endTime) / 1_000_000 - Date.now()) / 1000),
      )
    : 0;
  return (
    <div className="bg-background/60 border border-border/40 rounded-lg p-3 text-center">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-foreground font-display font-bold text-sm">
        #{period ? String(period.periodNumber) : "…"}
      </p>
      <p className="text-primary text-xs mt-0.5">{remaining}s left</p>
    </div>
  );
}

// ── WinGo Management Section ──────────────────────────────────────────────────
function WinGoSection() {
  const setResult = useAdminSetManualResult();
  const clearResult = useAdminClearManualResult();
  const [periodType, setPeriodType] = useState<PeriodType>(PeriodType.min1);
  const [number, setNumber] = useState("5");
  const [color, setColor] = useState<Color>(Color.green);
  const [size, setSize] = useState<Size>(Size.big);
  const { data: currentPeriod } = useCurrentPeriod(periodType);

  const PERIOD_LABELS: Record<PeriodType, string> = {
    [PeriodType.sec30]: "30s",
    [PeriodType.min1]: "1 Min",
    [PeriodType.min3]: "3 Min",
    [PeriodType.min5]: "5 Min",
  };

  async function handleSetResult() {
    const num = Number.parseInt(number);
    if (Number.isNaN(num) || num < 0 || num > 9) {
      toast.error("Number must be 0–9");
      return;
    }
    if (!currentPeriod) {
      toast.error("Period not loaded yet");
      return;
    }
    try {
      await setResult.mutateAsync({
        periodType,
        periodNumber: currentPeriod.periodNumber,
        result: { number: BigInt(num), color, size },
      });
      toast.success("Manual result set for next draw!");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to set result");
    }
  }

  async function handleClearResult() {
    if (!currentPeriod) {
      toast.error("Period not loaded yet");
      return;
    }
    try {
      await clearResult.mutateAsync({
        periodType,
        periodNumber: currentPeriod.periodNumber,
      });
      toast.success("Override cleared — back to random mode");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to clear override");
    }
  }

  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-accent/5 border-b border-border/40">
        <Gamepad2 className="w-4 h-4 text-accent" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          WinGo Management
        </h3>
      </div>
      <div className="p-4 space-y-4">
        {/* Period overview */}
        <div className="grid grid-cols-4 gap-2">
          {Object.values(PeriodType).map((pt) => (
            <PeriodCard key={pt} periodType={pt} label={PERIOD_LABELS[pt]} />
          ))}
        </div>

        <div className="h-px bg-border/40" />
        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
          Manual Override
        </p>

        {/* Period Type Select */}
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Period Type</Label>
          <Select
            value={periodType}
            onValueChange={(v) => setPeriodType(v as PeriodType)}
          >
            <SelectTrigger
              data-ocid="admin.wingo_period_select"
              className="bg-background border-border h-9 text-sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {Object.values(PeriodType).map((pt) => (
                <SelectItem key={pt} value={pt}>
                  {PERIOD_LABELS[pt]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Number, Color, Size */}
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">
              Number (0–9)
            </Label>
            <Input
              data-ocid="admin.wingo_number_input"
              type="number"
              min={0}
              max={9}
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="bg-background border-border h-9 text-sm"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Color</Label>
            <Select value={color} onValueChange={(v) => setColor(v as Color)}>
              <SelectTrigger
                data-ocid="admin.wingo_color_select"
                className="bg-background border-border h-9 text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value={Color.green}>
                  <span className="text-game-green">Green</span>
                </SelectItem>
                <SelectItem value={Color.red}>
                  <span className="text-game-red">Red</span>
                </SelectItem>
                <SelectItem value={Color.violet}>
                  <span className="text-game-violet">Violet</span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Size</Label>
            <Select value={size} onValueChange={(v) => setSize(v as Size)}>
              <SelectTrigger
                data-ocid="admin.wingo_size_select"
                className="bg-background border-border h-9 text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value={Size.big}>Big</SelectItem>
                <SelectItem value={Size.small}>Small</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            data-ocid="admin.wingo_set_button"
            type="button"
            className="bg-accent text-accent-foreground font-semibold h-9 text-sm"
            onClick={handleSetResult}
            disabled={setResult.isPending}
          >
            {setResult.isPending ? "Setting…" : "Set Result"}
          </Button>
          <Button
            data-ocid="admin.wingo_clear_button"
            type="button"
            variant="outline"
            className="border-border text-muted-foreground hover:text-foreground h-9 text-sm"
            onClick={handleClearResult}
            disabled={clearResult.isPending}
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
            {clearResult.isPending ? "Clearing…" : "Random Mode"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Aviator Override Section ──────────────────────────────────────────────────
function AviatorOverrideSection() {
  const setOverride = useAviatorSetOverride();
  const clearOverride = useAviatorClearOverride();
  const [multiplier, setMultiplier] = useState("2.50");
  const [activeOverride, setActiveOverride] = useState<string | null>(null);

  async function handleSet() {
    const val = Number.parseFloat(multiplier);
    if (Number.isNaN(val) || val < 1.0 || val > 1000) {
      toast.error("Multiplier must be between 1.00 and 1000.00");
      return;
    }
    try {
      await setOverride.mutateAsync(BigInt(Math.round(val * 100)));
      setActiveOverride(val.toFixed(2));
      toast.success(`Aviator will crash at ${val.toFixed(2)}x next round`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to set override");
    }
  }

  async function handleClear() {
    try {
      await clearOverride.mutateAsync();
      setActiveOverride(null);
      toast.success("Aviator override cleared — back to random mode");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to clear override");
    }
  }

  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-accent/5 border-b border-border/40">
        <Gamepad2 className="w-4 h-4 text-accent" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          Aviator Override
        </h3>
        {activeOverride && (
          <Badge className="ml-auto text-xs px-2 py-0 bg-orange-500/15 text-orange-400 border border-orange-500/30">
            Crash @ {activeOverride}x
          </Badge>
        )}
        {!activeOverride && (
          <Badge className="ml-auto text-xs px-2 py-0 bg-muted text-muted-foreground">
            Random
          </Badge>
        )}
      </div>
      <div className="p-4 space-y-3">
        <p className="text-xs text-muted-foreground">
          Set a specific crash multiplier for the next Aviator round. Leave
          blank to use random results.
        </p>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">
            Crash Multiplier (e.g. 2.50 = crash at 2.50x)
          </Label>
          <Input
            data-ocid="admin.aviator_multiplier_input"
            type="number"
            min={1.0}
            step={0.01}
            value={multiplier}
            onChange={(e) => setMultiplier(e.target.value)}
            className="bg-background border-border h-9 text-sm"
            placeholder="e.g. 2.50"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Button
            data-ocid="admin.aviator_set_button"
            type="button"
            className="bg-accent text-accent-foreground font-semibold h-9 text-sm"
            onClick={handleSet}
            disabled={setOverride.isPending}
          >
            {setOverride.isPending ? "Setting…" : "Set Override"}
          </Button>
          <Button
            data-ocid="admin.aviator_clear_button"
            type="button"
            variant="outline"
            className="border-border text-muted-foreground hover:text-foreground h-9 text-sm"
            onClick={handleClear}
            disabled={clearOverride.isPending}
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
            {clearOverride.isPending ? "Clearing…" : "Random Mode"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Chicken Road Override Section ─────────────────────────────────────────────
function ChickenRoadOverrideSection() {
  const setOverride = useCRSetObstacleOverride();
  const clearOverride = useCRClearObstacleOverride();
  const [lane, setLane] = useState("5");
  const [activeOverride, setActiveOverride] = useState<string | null>(null);

  async function handleSet() {
    const laneNum = Number.parseInt(lane);
    if (Number.isNaN(laneNum) || laneNum < 1 || laneNum > 10) {
      toast.error("Lane must be between 1 and 10");
      return;
    }
    try {
      await setOverride.mutateAsync([BigInt(laneNum)]);
      setActiveOverride(String(laneNum));
      toast.success(`Chicken Road: obstacle set at lane ${laneNum} next round`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to set override");
    }
  }

  async function handleClear() {
    try {
      await clearOverride.mutateAsync();
      setActiveOverride(null);
      toast.success("Chicken Road override cleared — back to random mode");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to clear override");
    }
  }

  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-accent/5 border-b border-border/40">
        <Gamepad2 className="w-4 h-4 text-accent" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          Chicken Road Override
        </h3>
        {activeOverride && (
          <Badge className="ml-auto text-xs px-2 py-0 bg-orange-500/15 text-orange-400 border border-orange-500/30">
            Obstacle @ Lane {activeOverride}
          </Badge>
        )}
        {!activeOverride && (
          <Badge className="ml-auto text-xs px-2 py-0 bg-muted text-muted-foreground">
            Random
          </Badge>
        )}
      </div>
      <div className="p-4 space-y-3">
        <p className="text-xs text-muted-foreground">
          Set a specific lane (1–10) to place the obstacle on for the next
          Chicken Road round.
        </p>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">
            Obstacle Lane (1–10)
          </Label>
          <Select value={lane} onValueChange={setLane}>
            <SelectTrigger
              data-ocid="admin.cr_lane_select"
              className="bg-background border-border h-9 text-sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <SelectItem key={n} value={String(n)}>
                  Lane {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Button
            data-ocid="admin.cr_set_button"
            type="button"
            className="bg-accent text-accent-foreground font-semibold h-9 text-sm"
            onClick={handleSet}
            disabled={setOverride.isPending}
          >
            {setOverride.isPending ? "Setting…" : "Set Override"}
          </Button>
          <Button
            data-ocid="admin.cr_clear_button"
            type="button"
            variant="outline"
            className="border-border text-muted-foreground hover:text-foreground h-9 text-sm"
            onClick={handleClear}
            disabled={clearOverride.isPending}
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
            {clearOverride.isPending ? "Clearing…" : "Random Mode"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Payment QR Section ───────────────────────────────────────────────────────
function PaymentQRSection() {
  const { data: currentQR = "" } = useGetPaymentQR();
  const saveQR = useAdminSetPaymentQR();
  const [qrInput, setQrInput] = useState("");
  const [saved, setSaved] = useState(false);

  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initializedRef.current && currentQR) {
      setQrInput(currentQR);
      initializedRef.current = true;
    }
  }, [currentQR]);

  async function handleSave() {
    if (!qrInput.trim()) {
      toast.error("Enter a UPI ID or paste a base64 QR image");
      return;
    }
    try {
      await saveQR.mutateAsync(qrInput.trim());
      setSaved(true);
      toast.success("Payment QR saved!");
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  const isImage = qrInput.startsWith("data:");

  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
      <div
        className="flex items-center gap-2 px-4 py-3 border-b border-border/40"
        style={{ background: "rgba(0,201,167,0.06)" }}
      >
        <QrCode className="w-4 h-4" style={{ color: "#00c9a7" }} />
        <h3 className="font-display font-semibold text-sm text-foreground">
          Payment QR Setup
        </h3>
      </div>
      <div className="p-4 space-y-4">
        <p className="text-xs text-muted-foreground">
          Enter UPI ID (e.g. 9876543210@ybl) or paste a base64 QR image data URL
        </p>
        <Textarea
          data-ocid="admin.qr_input"
          value={qrInput}
          onChange={(e) => setQrInput(e.target.value)}
          placeholder="9876543210@ybl  or  data:image/png;base64,..."
          className="bg-background border-border text-sm font-mono min-h-[80px] resize-none"
        />
        {qrInput && (
          <div
            className="flex flex-col items-center gap-2 py-3 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <p className="text-[11px] text-muted-foreground mb-1">Preview</p>
            {isImage ? (
              <img
                src={qrInput}
                alt="Payment QR"
                className="max-w-[192px] rounded-xl object-contain"
                style={{ background: "white", padding: "8px" }}
              />
            ) : (
              <div
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
                style={{
                  background: "rgba(0,201,167,0.08)",
                  border: "1px solid rgba(0,201,167,0.25)",
                }}
              >
                <span
                  className="text-sm font-bold font-mono"
                  style={{ color: "#00c9a7" }}
                >
                  {qrInput}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(qrInput);
                    toast.success("Copied!");
                  }}
                  className="p-1 rounded hover:bg-white/10 transition-colors"
                  aria-label="Copy UPI ID"
                >
                  <ClipboardCopy
                    className="w-3.5 h-3.5"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  />
                </button>
              </div>
            )}
          </div>
        )}
        <Button
          data-ocid="admin.qr_save_button"
          type="button"
          className="w-full h-9 text-sm font-semibold"
          style={{
            background: saved ? "#16a34a" : "#00c9a7",
            color: "#0a0e27",
          }}
          onClick={handleSave}
          disabled={saveQR.isPending}
        >
          {saveQR.isPending ? "Saving…" : saved ? "Saved ✓" : "Save QR"}
        </Button>
      </div>
    </div>
  );
}

// ── Deposit Requests Section ──────────────────────────────────────────────────
function DepositRequestRow({ req, idx }: { req: DepositRequest; idx: number }) {
  const approve = useAdminApproveDeposit();
  const reject = useAdminRejectDeposit();
  const [rejectReason, setRejectReason] = useState("");
  const [showReject, setShowReject] = useState(false);

  const isPending = req.status === DepositStatus.pending;
  const isApproved = req.status === DepositStatus.approved;

  const statusLabel = isPending
    ? "Pending"
    : isApproved
      ? "Approved"
      : "Rejected";
  const statusClass = isPending
    ? "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"
    : isApproved
      ? "bg-green-500/15 text-green-400 border-green-500/30"
      : "bg-red-500/15 text-red-400 border-red-500/30";

  const dateStr = new Date(Number(req.createdAt) / 1_000_000).toLocaleString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    },
  );

  async function handleApprove() {
    try {
      await approve.mutateAsync(req.id);
      toast.success(`Deposit #${req.id} approved`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Approve failed");
    }
  }

  async function handleReject() {
    if (!rejectReason.trim()) {
      toast.error("Enter a reject reason");
      return;
    }
    try {
      await reject.mutateAsync({ requestId: req.id, reason: rejectReason });
      toast.success(`Deposit #${req.id} rejected`);
      setShowReject(false);
      setRejectReason("");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Reject failed");
    }
  }

  return (
    <div
      data-ocid={`admin.deposit_req.${idx}`}
      className="py-3 border-b border-border/40 last:border-0 space-y-2"
    >
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">
            User #{String(req.userId)}
          </p>
          <p className="text-xs text-muted-foreground">
            UTR:{" "}
            <span className="font-mono text-foreground/80">
              {req.utrNumber}
            </span>
          </p>
          <p className="text-xs text-muted-foreground">{dateStr}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-amber-400 font-bold text-sm">
            ₹{fmt(req.amount)}
          </span>
          <Badge className={`text-[10px] px-1.5 py-0 border ${statusClass}`}>
            {statusLabel}
          </Badge>
        </div>
      </div>
      {isPending && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <Button
              data-ocid={`admin.deposit_req.approve_button.${idx}`}
              type="button"
              size="sm"
              className="flex-1 h-8 text-xs font-semibold bg-green-600 hover:bg-green-500 text-white"
              onClick={handleApprove}
              disabled={approve.isPending}
            >
              <Check className="w-3 h-3 mr-1" />
              {approve.isPending ? "Approving…" : "Approve"}
            </Button>
            <Button
              data-ocid={`admin.deposit_req.reject_toggle.${idx}`}
              type="button"
              size="sm"
              variant="outline"
              className="flex-1 h-8 text-xs font-semibold border-red-500/40 text-red-400 hover:bg-red-500/10"
              onClick={() => setShowReject((v) => !v)}
            >
              <X className="w-3 h-3 mr-1" />
              Reject
            </Button>
          </div>
          {showReject && (
            <div className="flex gap-2">
              <Input
                data-ocid={`admin.deposit_req.reject_reason.${idx}`}
                placeholder="Reason (required)"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="flex-1 bg-background border-border h-8 text-xs"
              />
              <Button
                data-ocid={`admin.deposit_req.reject_button.${idx}`}
                type="button"
                size="sm"
                className="h-8 text-xs font-semibold bg-red-600 hover:bg-red-500 text-white px-3"
                onClick={handleReject}
                disabled={reject.isPending}
              >
                {reject.isPending ? "…" : "Confirm"}
              </Button>
            </div>
          )}
        </div>
      )}
      {!isPending && req.adminNote && (
        <p className="text-xs text-muted-foreground italic">
          Note: {req.adminNote}
        </p>
      )}
    </div>
  );
}

function DepositRequestsSection() {
  const { data: requests = [], isLoading } = useAdminGetDepositRequests();
  const sorted = [...requests].sort((a, b) => Number(b.id) - Number(a.id));
  const pendingCount = sorted.filter(
    (r) => r.status === DepositStatus.pending,
  ).length;

  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-amber-500/5 border-b border-border/40">
        <FileCheck className="w-4 h-4 text-amber-400" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          Deposit Requests
        </h3>
        {pendingCount > 0 && (
          <Badge className="ml-auto text-xs px-2 py-0 bg-amber-500/15 text-amber-400 border border-amber-500/30">
            {pendingCount} pending
          </Badge>
        )}
        {pendingCount === 0 && requests.length > 0 && (
          <Badge className="ml-auto text-xs px-2 py-0 bg-muted text-muted-foreground">
            {requests.length} total
          </Badge>
        )}
      </div>
      <div className="px-4">
        {isLoading ? (
          <div
            className="space-y-3 py-3"
            data-ocid="admin.deposit_requests_loading_state"
          >
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full rounded-lg" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="py-8 text-center"
            data-ocid="admin.deposit_requests_empty_state"
          >
            <p className="text-muted-foreground text-sm">
              No deposit requests yet
            </p>
          </div>
        ) : (
          sorted.map((req, i) => (
            <DepositRequestRow key={String(req.id)} req={req} idx={i + 1} />
          ))
        )}
      </div>
    </div>
  );
}

// ── User Row ──────────────────────────────────────────────────────────────────
function UserRow({ user, idx }: { user: UserPublic; idx: number }) {
  const addBalance = useAdminAddBalance();
  const [showAddBalance, setShowAddBalance] = useState(false);
  const [addAmt, setAddAmt] = useState("");
  const [addSuccess, setAddSuccess] = useState(false);

  const uid = String(user.id).padStart(8, "0");
  const createdAt = new Date(
    Number(user.createdAt) / 1_000_000,
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  async function handleAddBalance() {
    const num = Number.parseFloat(addAmt);
    if (Number.isNaN(num) || num <= 0) {
      toast.error("Enter a valid amount");
      return;
    }
    try {
      await addBalance.mutateAsync({
        userId: user.id,
        amount: BigInt(Math.round(num * 100)),
      });
      setAddSuccess(true);
      toast.success(`₹${num.toFixed(2)} added to ${user.phone}`);
      setAddAmt("");
      setShowAddBalance(false);
      setTimeout(() => setAddSuccess(false), 3000);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Add balance failed");
    }
  }

  return (
    <div
      data-ocid={`admin.user.${idx}`}
      className="py-3 border-b border-border/40 last:border-0 space-y-2"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
          <span className="text-primary text-xs font-bold">
            {user.phone.slice(-2)}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {user.phone}
          </p>
          <p className="text-xs text-muted-foreground">
            UID: {uid} · {createdAt}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-accent font-display font-bold text-sm">
            ₹{fmt(user.balance)}
          </span>
          {user.isAdmin && (
            <Badge className="text-[10px] px-1.5 py-0 bg-accent/20 text-accent border border-accent/40">
              Admin
            </Badge>
          )}
        </div>
        <Button
          data-ocid={`admin.user.add_balance_button.${idx}`}
          type="button"
          size="sm"
          className="h-7 text-xs font-semibold px-2"
          style={{
            background: addSuccess ? "#16a34a" : "rgba(0,201,167,0.15)",
            color: addSuccess ? "white" : "#00c9a7",
            border: "1px solid rgba(0,201,167,0.35)",
          }}
          onClick={() => setShowAddBalance((v) => !v)}
        >
          {addSuccess ? <Check className="w-3 h-3" /> : "+"}
        </Button>
      </div>
      {showAddBalance && (
        <div className="flex gap-2 pl-11">
          <Input
            data-ocid={`admin.user.add_balance_input.${idx}`}
            type="number"
            placeholder="Amount ₹"
            value={addAmt}
            onChange={(e) => setAddAmt(e.target.value)}
            className="flex-1 bg-background border-border h-8 text-xs"
          />
          <Button
            data-ocid={`admin.user.add_balance_confirm.${idx}`}
            type="button"
            size="sm"
            className="h-8 text-xs font-semibold px-3"
            style={{ background: "#00c9a7", color: "#0a0e27" }}
            onClick={handleAddBalance}
            disabled={addBalance.isPending}
          >
            {addBalance.isPending ? "…" : "Confirm"}
          </Button>
        </div>
      )}
    </div>
  );
}

// ── Users Section ─────────────────────────────────────────────────────────────
function UsersSection() {
  const { data: users, isLoading } = useListUsers();

  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 border-b border-border/40">
        <Users className="w-4 h-4 text-muted-foreground" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          User Management
        </h3>
        {users && (
          <Badge className="ml-auto text-xs px-2 py-0 bg-muted text-muted-foreground">
            {users.length} users
          </Badge>
        )}
      </div>
      <div className="px-4">
        {isLoading ? (
          <div className="space-y-3 py-3" data-ocid="admin.users_loading_state">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : !users || users.length === 0 ? (
          <div className="py-8 text-center" data-ocid="admin.users_empty_state">
            <p className="text-muted-foreground text-sm">No registered users</p>
          </div>
        ) : (
          users.map((u, i) => (
            <UserRow key={String(u.id)} user={u} idx={i + 1} />
          ))
        )}
      </div>
    </div>
  );
}

// ── Main Admin Page ───────────────────────────────────────────────────────────
const ADMIN_KEY = "jalwa_admin_authenticated";
const ADMIN_TOKEN_KEY = "jalwa_admin_token";
const ADMIN_PASSWORD = "jalwa11760000";

function AdminLoginGate({ onSuccess }: { onSuccess: () => void }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const { actor } = useBackendActor();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pw !== ADMIN_PASSWORD) {
      setError("Incorrect password. Please try again.");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }
    if (!actor) {
      setError("Backend not ready. Please try again.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await actor.adminLogin(pw);
      if (res.__kind__ === "err") {
        setError("Login failed. Please try again.");
        setShaking(true);
        setTimeout(() => setShaking(false), 500);
        return;
      }
      localStorage.setItem(ADMIN_TOKEN_KEY, res.ok);
      localStorage.setItem(ADMIN_KEY, "true");
      onSuccess();
    } catch {
      setError("Login failed. Please try again.");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "#0a0e27" }}
      data-ocid="admin.login_page"
    >
      <div
        className={`w-full max-w-sm rounded-2xl border border-border/60 overflow-hidden shadow-2xl ${
          shaking ? "animate-[shake_0.4s_ease-in-out]" : ""
        }`}
        style={{ background: "#0d1535" }}
      >
        {/* Header */}
        <div
          className="flex flex-col items-center gap-3 px-6 py-8 border-b"
          style={{ borderColor: "rgba(0,201,167,0.15)" }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
            style={{
              background: "rgba(0,201,167,0.15)",
              border: "1.5px solid rgba(0,201,167,0.4)",
            }}
          >
            <Shield className="w-8 h-8" style={{ color: "#00c9a7" }} />
          </div>
          <div className="text-center">
            <h1
              className="font-display font-bold text-2xl tracking-tight"
              style={{ color: "#ffffff" }}
            >
              Jalwa Zone Admin
            </h1>
            <p
              className="text-sm mt-1"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              Enter your admin password to continue
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="admin-pw"
              className="text-sm font-medium"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              Password
            </Label>
            <Input
              id="admin-pw"
              data-ocid="admin.login_input"
              type="password"
              value={pw}
              onChange={(e) => {
                setPw(e.target.value);
                setError("");
              }}
              placeholder="Enter admin password"
              autoComplete="current-password"
              className="h-11 text-sm border focus:ring-0"
              style={{
                background: "rgba(255,255,255,0.06)",
                borderColor: error ? "#ef4444" : "rgba(0,201,167,0.25)",
                color: "#ffffff",
              }}
            />
            {error && (
              <p
                className="text-xs mt-1"
                data-ocid="admin.login_error_state"
                style={{ color: "#ef4444" }}
              >
                {error}
              </p>
            )}
          </div>
          <Button
            type="submit"
            data-ocid="admin.login_submit_button"
            className="w-full h-11 font-semibold text-sm"
            disabled={loading}
            style={{
              background: "#00c9a7",
              color: "#0a0e27",
            }}
          >
            {loading ? "Verifying…" : "Access Admin Panel"}
          </Button>
        </form>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }
      `}</style>
    </div>
  );
}

export function AdminPage() {
  const [isAuthed, setIsAuthed] = useState(
    () =>
      localStorage.getItem(ADMIN_KEY) === "true" &&
      !!localStorage.getItem(ADMIN_TOKEN_KEY),
  );

  useEffect(() => {
    const check = () =>
      setIsAuthed(
        localStorage.getItem(ADMIN_KEY) === "true" &&
          !!localStorage.getItem(ADMIN_TOKEN_KEY),
      );
    window.addEventListener("storage", check);
    return () => window.removeEventListener("storage", check);
  }, []);

  function handleLogout() {
    localStorage.removeItem(ADMIN_KEY);
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    setIsAuthed(false);
  }

  if (!isAuthed) {
    return <AdminLoginGate onSuccess={() => setIsAuthed(true)} />;
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="admin.page">
      {/* Admin Header */}
      <div className="bg-card border-b border-border/60 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center">
            <Shield className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h1 className="text-foreground font-display font-bold text-lg leading-tight">
              Admin Panel
            </h1>
            <p className="text-muted-foreground text-xs">
              Jalwa.Zone Control Center
            </p>
          </div>
          <Button
            type="button"
            data-ocid="admin.logout_button"
            variant="outline"
            className="ml-auto border-border text-muted-foreground hover:text-foreground text-xs h-8 px-3"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </div>

      <div className="px-4 py-5 space-y-5">
        {/* Payment QR Setup */}
        <PaymentQRSection />

        {/* Deposit Requests */}
        <DepositRequestsSection />

        {/* Deposit Settings */}
        <WalletSettingsSection
          title="Deposit Settings"
          icon={Settings}
          useSettingsHook={
            useDepositSettings as () => {
              data:
                | { minAmount: bigint; maxAmount: bigint; enabled: boolean }
                | null
                | undefined;
              isLoading: boolean;
            }
          }
          useSaveHook={
            useAdminSetDepositSettings as () => {
              mutateAsync: (s: {
                minAmount: bigint;
                maxAmount: bigint;
                enabled: boolean;
              }) => Promise<null | undefined>;
              isPending: boolean;
            }
          }
          ocidPrefix="admin.deposit"
        />

        {/* Withdrawal Settings */}
        <WalletSettingsSection
          title="Withdrawal Settings"
          icon={Settings}
          useSettingsHook={
            useWithdrawalSettings as () => {
              data:
                | { minAmount: bigint; maxAmount: bigint; enabled: boolean }
                | null
                | undefined;
              isLoading: boolean;
            }
          }
          useSaveHook={
            useAdminSetWithdrawalSettings as () => {
              mutateAsync: (s: {
                minAmount: bigint;
                maxAmount: bigint;
                enabled: boolean;
              }) => Promise<null | undefined>;
              isPending: boolean;
            }
          }
          ocidPrefix="admin.withdrawal"
        />

        {/* WinGo Management */}
        <WinGoSection />

        {/* Aviator Override */}
        <AviatorOverrideSection />

        {/* Chicken Road Override */}
        <ChickenRoadOverrideSection />

        {/* User Management */}
        <UsersSection />
      </div>
    </div>
  );
}

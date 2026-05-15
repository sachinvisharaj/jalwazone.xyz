var Color = /* @__PURE__ */ ((Color2) => {
  Color2["red"] = "red";
  Color2["green"] = "green";
  Color2["violet"] = "violet";
  return Color2;
})(Color || {});
var DepositStatus = /* @__PURE__ */ ((DepositStatus2) => {
  DepositStatus2["pending"] = "pending";
  DepositStatus2["approved"] = "approved";
  DepositStatus2["rejected"] = "rejected";
  return DepositStatus2;
})(DepositStatus || {});
var PeriodType = /* @__PURE__ */ ((PeriodType2) => {
  PeriodType2["min1"] = "min1";
  PeriodType2["min3"] = "min3";
  PeriodType2["min5"] = "min5";
  PeriodType2["sec30"] = "sec30";
  return PeriodType2;
})(PeriodType || {});
var Size = /* @__PURE__ */ ((Size2) => {
  Size2["big"] = "big";
  Size2["small"] = "small";
  return Size2;
})(Size || {});
var TxKind = /* @__PURE__ */ ((TxKind2) => {
  TxKind2["betLost"] = "betLost";
  TxKind2["deposit"] = "deposit";
  TxKind2["betPlaced"] = "betPlaced";
  TxKind2["withdrawal"] = "withdrawal";
  TxKind2["betWon"] = "betWon";
  TxKind2["adminCredit"] = "adminCredit";
  return TxKind2;
})(TxKind || {});
export {
  Color as C,
  DepositStatus as D,
  PeriodType as P,
  Size as S,
  TxKind as T
};

export type AlertSeverity = "critical" | "high" | "medium" | "low";
export type AlertStatus = "open" | "acknowledged";

export type Alert = {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  sourceAgent: string;
  status: AlertStatus;
  triggeredAt: string;
};

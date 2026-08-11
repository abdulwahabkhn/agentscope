import type { AlertSeverity } from "@/types/alert";

const styles: Record<AlertSeverity, string> = {
  critical: "bg-red-100 text-red-700",
  high: "bg-red-50 text-red-700",
  medium: "bg-amber-50 text-amber-700",
  low: "bg-blue-50 text-blue-700",
};

export default function SeverityBadge({ severity }: { severity: AlertSeverity }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[severity]}`}>{severity}</span>;
}

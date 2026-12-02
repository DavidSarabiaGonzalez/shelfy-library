import type { LoanOverview } from "../types/loan";

export function getBorderColor() {
  const colors = [
    "bg-spine-leather border-spine-leather-dark",
    "bg-spine-ink-blue border-spine-ink-blue-dark",
    "bg-spine-green border-spine-green-dark",
    "bg-spine-ochre border-spine-ochre-dark",
    "bg-spine-graphite border-spine-graphite-dark",
    "bg-spine-linen-dark border-spine-linen-dark-dark",
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

export function getStatusColor(status: LoanOverview["effective_status"]) {
  switch (status) {
    case "ACTIVE":
      return "text-success";
    case "LATE":
      return "text-danger";
    case "LOST":
      return "text-gray-500";
    case "RESERVED":
      return "text-spine-blue";
    case "RETURNED":
      return "text-spine-linen-dark";
    default:
      return "text-transparent";
  }
}

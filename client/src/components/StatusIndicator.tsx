import type { ProjectStatus } from "@/data/projects";

interface StatusIndicatorProps {
  status: ProjectStatus;
  period?: string;
  "data-testid"?: string;
}

const statusColors: Record<ProjectStatus, string> = {
  Prototype: "bg-sky-500",
  Completed: "bg-green-500",
};

export function StatusIndicator({ status, period, "data-testid": testId }: StatusIndicatorProps) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground" data-testid={testId}>
      <span className={`h-2 w-2 rounded-full ${statusColors[status]}`} />
      {status}
      {period && <span>· {period}</span>}
    </span>
  );
}

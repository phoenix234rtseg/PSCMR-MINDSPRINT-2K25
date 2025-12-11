import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge, { StatusType } from "./StatusBadge";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  name: string;
  value: string;
  unit?: string;
  referenceRange?: string;
  status: StatusType;
  explanation?: string;
  className?: string;
}

export default function MetricCard({
  name,
  value,
  unit,
  referenceRange,
  status,
  explanation,
  className,
}: MetricCardProps) {
  return (
    <Card className={cn("", className)} data-testid={`card-metric-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="pb-2 flex flex-row items-start justify-between gap-4 flex-wrap">
        <div>
          <CardTitle className="text-base font-medium text-muted-foreground">{name}</CardTitle>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-bold text-foreground" data-testid="text-metric-value">{value}</span>
            {unit && <span className="text-muted-foreground">{unit}</span>}
          </div>
        </div>
        <StatusBadge status={status} />
      </CardHeader>
      <CardContent className="pt-0">
        {referenceRange && (
          <p className="text-sm text-muted-foreground mb-2">
            Reference: {referenceRange}
          </p>
        )}
        {explanation && (
          <p className="text-sm text-foreground leading-relaxed mt-3 pt-3 border-t">
            {explanation}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

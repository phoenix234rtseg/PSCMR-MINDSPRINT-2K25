import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ImageTagProps {
  label: string;
  type?: "region" | "finding" | "note";
  className?: string;
}

const typeStyles = {
  region: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  finding: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  note: "bg-slate-100 text-slate-700 dark:bg-slate-800/50 dark:text-slate-300",
};

export default function ImageTag({ label, type = "region", className }: ImageTagProps) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "font-medium px-3 py-1",
        typeStyles[type],
        className
      )}
      data-testid={`tag-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {label}
    </Badge>
  );
}

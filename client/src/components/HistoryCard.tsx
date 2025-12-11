import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Image, ChevronRight, Calendar } from "lucide-react";
import StatusBadge, { StatusType } from "./StatusBadge";
import { cn } from "@/lib/utils";

interface HistoryCardProps {
  id: string;
  type: "lab" | "image";
  title: string;
  date: string;
  status?: StatusType;
  summary?: string;
  thumbnail?: string;
  onClick?: () => void;
  className?: string;
}

export default function HistoryCard({
  id,
  type,
  title,
  date,
  status,
  summary,
  thumbnail,
  onClick,
  className,
}: HistoryCardProps) {
  const Icon = type === "lab" ? FileText : Image;

  return (
    <Card
      className={cn("group hover-elevate cursor-pointer transition-all duration-200", className)}
      onClick={onClick}
      data-testid={`card-history-${id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
              className="h-16 w-16 rounded-lg object-cover flex-shrink-0"
            />
          ) : (
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="h-7 w-7 text-primary" />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground truncate" data-testid="text-history-title">
                {title}
              </h3>
              {status && <StatusBadge status={status} />}
            </div>

            <div className="flex items-center gap-1.5 mt-1 text-sm text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>{date}</span>
            </div>

            {summary && (
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {summary}
              </p>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            data-testid="button-view-details"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

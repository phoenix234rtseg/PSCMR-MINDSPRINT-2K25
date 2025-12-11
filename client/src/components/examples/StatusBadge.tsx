import StatusBadge from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-3 p-6">
      <StatusBadge status="normal" />
      <StatusBadge status="high" />
      <StatusBadge status="low" />
      <StatusBadge status="review" />
      <StatusBadge status="info" />
    </div>
  );
}

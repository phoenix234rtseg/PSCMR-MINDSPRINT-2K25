import MetricCard from "../MetricCard";

export default function MetricCardExample() {
  return (
    <div className="max-w-md p-6">
      <MetricCard
        name="Hemoglobin"
        value="14.5"
        unit="g/dL"
        referenceRange="12.0 - 16.0 g/dL"
        status="normal"
        explanation="Your hemoglobin level is within the normal range, indicating healthy oxygen-carrying capacity in your blood."
      />
    </div>
  );
}

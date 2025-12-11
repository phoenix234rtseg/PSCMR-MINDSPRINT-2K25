import HistoryCard from "../HistoryCard";

export default function HistoryCardExample() {
  return (
    <div className="max-w-lg p-6 space-y-4">
      <HistoryCard
        id="1"
        type="lab"
        title="Complete Blood Count"
        date="Dec 10, 2025"
        status="normal"
        summary="All values within normal range. No concerns identified."
        onClick={() => console.log("View lab report")}
      />
      <HistoryCard
        id="2"
        type="image"
        title="Chest X-Ray Analysis"
        date="Dec 8, 2025"
        status="review"
        summary="Minor opacity detected in lower left region."
        onClick={() => console.log("View image")}
      />
    </div>
  );
}

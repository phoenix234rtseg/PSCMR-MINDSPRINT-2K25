import ImageTag from "../ImageTag";

export default function ImageTagExample() {
  return (
    <div className="flex flex-wrap gap-2 p-6">
      <ImageTag label="Left Lung" type="region" />
      <ImageTag label="Right Lung" type="region" />
      <ImageTag label="Opacity Detected" type="finding" />
      <ImageTag label="Region Needs Review" type="note" />
    </div>
  );
}

import FeatureCard from "../FeatureCard";
import { FileText } from "lucide-react";

export default function FeatureCardExample() {
  return (
    <div className="max-w-sm p-6">
      <FeatureCard
        icon={FileText}
        title="Lab Interpreter"
        description="Upload your lab reports and get instant AI-powered interpretations with clear explanations."
        onClick={() => console.log("Feature card clicked")}
      />
    </div>
  );
}

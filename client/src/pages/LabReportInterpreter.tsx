import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import UploadBox from "@/components/UploadBox";
import MetricCard from "@/components/MetricCard";
import { StatusType } from "@/components/StatusBadge";
import { FileText, Loader2, Lightbulb, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface LabMetric {
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: StatusType;
  explanation: string;
}

interface LabResults {
  metrics: LabMetric[];
  lifestyle: string[];
}

// todo: remove mock functionality
const mockLabResults: LabResults = {
  metrics: [
    {
      name: "Hemoglobin",
      value: "14.5",
      unit: "g/dL",
      referenceRange: "12.0 - 16.0 g/dL",
      status: "normal",
      explanation: "Your hemoglobin is within the healthy range, indicating good oxygen-carrying capacity in your blood.",
    },
    {
      name: "White Blood Cells",
      value: "11.2",
      unit: "x10^9/L",
      referenceRange: "4.0 - 11.0 x10^9/L",
      status: "high",
      explanation: "Slightly elevated WBC count may indicate your body is fighting an infection or inflammation.",
    },
    {
      name: "Platelets",
      value: "145",
      unit: "x10^9/L",
      referenceRange: "150 - 400 x10^9/L",
      status: "low",
      explanation: "Your platelet count is slightly below normal. This may require monitoring but is usually not a concern.",
    },
    {
      name: "TSH (Thyroid)",
      value: "2.1",
      unit: "mIU/L",
      referenceRange: "0.4 - 4.0 mIU/L",
      status: "normal",
      explanation: "Your thyroid function appears normal based on this TSH level.",
    },
    {
      name: "Total Cholesterol",
      value: "195",
      unit: "mg/dL",
      referenceRange: "<200 mg/dL",
      status: "normal",
      explanation: "Your cholesterol level is within the desirable range for cardiovascular health.",
    },
    {
      name: "Glucose (Fasting)",
      value: "105",
      unit: "mg/dL",
      referenceRange: "70 - 100 mg/dL",
      status: "review",
      explanation: "Your fasting glucose is slightly elevated. Consider dietary changes and follow up with your doctor.",
    },
  ],
  lifestyle: [
    "Consider adding more iron-rich foods like spinach and lean meats to support blood health",
    "Stay hydrated with 8-10 glasses of water daily",
    "Monitor your glucose levels and reduce refined sugar intake",
    "Include 30 minutes of moderate exercise at least 5 days a week",
    "Ensure adequate sleep (7-9 hours) to support immune function",
  ],
};

export default function LabReportInterpreter() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<LabResults | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setResults(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    // todo: remove mock functionality - replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setResults(mockLabResults);
    setIsAnalyzing(false);
  };

  const handleReset = () => {
    setFile(null);
    setResults(null);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 mb-4" data-testid="button-back-home">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
                Lab Report Interpreter
              </h1>
              <p className="text-muted-foreground">
                Upload your lab report for AI-powered analysis
              </p>
            </div>
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Upload Lab Report</CardTitle>
            <CardDescription>
              Supported formats: PDF, JPG, PNG. Max file size: 10MB
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UploadBox
              accept=".pdf,.jpg,.jpeg,.png"
              onFileSelect={handleFileSelect}
              title="Upload Lab Report"
              description="Drop your lab report here or click to browse"
            />

            {file && !results && (
              <div className="mt-6 flex justify-center gap-4">
                <Button variant="outline" onClick={handleReset} data-testid="button-reset">
                  Clear
                </Button>
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="gap-2"
                  data-testid="button-interpret"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <FileText className="h-4 w-4" />
                      Interpret Report
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {results && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-results-title">
                Analysis Results
              </h2>
              
              <div className="grid gap-4 md:grid-cols-2">
                {results.metrics.map((metric) => (
                  <MetricCard
                    key={metric.name}
                    name={metric.name}
                    value={metric.value}
                    unit={metric.unit}
                    referenceRange={metric.referenceRange}
                    status={metric.status}
                    explanation={metric.explanation}
                  />
                ))}
              </div>
            </div>

            <Separator />

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Lifestyle Suggestions
                </CardTitle>
                <CardDescription>
                  Personalized recommendations based on your results
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {results.lifestyle.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                        {index + 1}
                      </span>
                      <span className="text-foreground leading-relaxed">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={handleReset} data-testid="button-analyze-another">
                Analyze Another Report
              </Button>
              <Link href="/dashboard">
                <Button data-testid="button-view-dashboard">View Dashboard</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

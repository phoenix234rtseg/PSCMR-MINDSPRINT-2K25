import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import UploadBox from "@/components/UploadBox";
import ImageTag from "@/components/ImageTag";
import { Image, Loader2, ArrowLeft, AlertTriangle, Info } from "lucide-react";
import { Link } from "wouter";

interface TagResult {
  label: string;
  type: "region" | "finding" | "note";
}

interface ImageAnalysis {
  tags: TagResult[];
  notes: string[];
}

// todo: remove mock functionality
const mockImageAnalysis: ImageAnalysis = {
  tags: [
    { label: "Left Lung", type: "region" },
    { label: "Right Lung", type: "region" },
    { label: "Heart", type: "region" },
    { label: "Ribcage", type: "region" },
    { label: "Spine", type: "region" },
    { label: "Minor Opacity", type: "finding" },
    { label: "Region Needs Review", type: "note" },
  ],
  notes: [
    "Minor opacity detected in the lower left lung region",
    "Heart size appears within normal limits",
    "No obvious fractures visible in the ribcage",
    "Recommend follow-up with radiologist for opacity assessment",
  ],
};

export default function MedicalImageTagging() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ImageAnalysis | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setResults(null);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    // todo: remove mock functionality - replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 2500));
    setResults(mockImageAnalysis);
    setIsAnalyzing(false);
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResults(null);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 mb-4" data-testid="button-back-home">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Image className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
                Medical Image Tagging
              </h1>
              <p className="text-muted-foreground">
                Upload X-rays, MRIs, or CT scans for AI analysis
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload Medical Image</CardTitle>
                <CardDescription>
                  Supported formats: JPG, PNG. Max file size: 10MB
                </CardDescription>
              </CardHeader>
              <CardContent>
                <UploadBox
                  accept="image/jpeg,image/png"
                  onFileSelect={handleFileSelect}
                  title="Upload Medical Image"
                  description="X-ray, MRI, or CT scan images"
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
                      data-testid="button-tag-image"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Image className="h-4 w-4" />
                          Tag Image
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {results && (
              <Card className="animate-in fade-in duration-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary" />
                    Analysis Notes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {results.notes.map((note, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                          {index + 1}
                        </span>
                        <span className="text-foreground leading-relaxed">{note}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            {preview && (
              <Card className="animate-in fade-in duration-300">
                <CardHeader>
                  <CardTitle>Image Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative rounded-lg overflow-hidden bg-muted">
                    <img
                      src={preview}
                      alt="Medical image preview"
                      className="w-full h-auto max-h-96 object-contain"
                      data-testid="img-medical-preview"
                    />
                    {isAnalyzing && (
                      <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                        <div className="flex flex-col items-center gap-3">
                          <Loader2 className="h-10 w-10 animate-spin text-primary" />
                          <span className="text-sm text-muted-foreground">Analyzing image...</span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {results && (
              <Card className="animate-in fade-in duration-500">
                <CardHeader>
                  <CardTitle>Detected Tags</CardTitle>
                  <CardDescription>
                    Identified regions and observations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {results.tags.map((tag, index) => (
                      <ImageTag key={index} label={tag.label} type={tag.type} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {results && (
              <Alert className="animate-in fade-in duration-500">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Important Disclaimer</AlertTitle>
                <AlertDescription>
                  This AI analysis is for informational purposes only and is not a medical diagnosis. 
                  Please consult with a qualified healthcare professional for proper interpretation.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>

        {results && (
          <div className="mt-8 flex justify-center gap-4 animate-in fade-in duration-500">
            <Button variant="outline" onClick={handleReset} data-testid="button-analyze-another">
              Analyze Another Image
            </Button>
            <Link href="/dashboard">
              <Button data-testid="button-view-dashboard">View Dashboard</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

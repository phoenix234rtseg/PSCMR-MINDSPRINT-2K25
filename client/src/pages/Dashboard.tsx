import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import HistoryCard from "@/components/HistoryCard";
import { FileText, Image, Plus, Activity, LayoutDashboard } from "lucide-react";
import { StatusType } from "@/components/StatusBadge";

interface HistoryItem {
  id: string;
  type: "lab" | "image";
  title: string;
  date: string;
  status: StatusType;
  summary: string;
}

// todo: remove mock functionality
const mockLabHistory: HistoryItem[] = [
  {
    id: "lab-1",
    type: "lab",
    title: "Complete Blood Count",
    date: "Dec 10, 2025",
    status: "normal",
    summary: "All values within normal range. Hemoglobin and WBC count are healthy.",
  },
  {
    id: "lab-2",
    type: "lab",
    title: "Thyroid Panel",
    date: "Dec 5, 2025",
    status: "review",
    summary: "TSH slightly elevated. Recommend follow-up in 3 months.",
  },
  {
    id: "lab-3",
    type: "lab",
    title: "Lipid Profile",
    date: "Nov 28, 2025",
    status: "normal",
    summary: "Cholesterol and triglycerides within healthy range.",
  },
  {
    id: "lab-4",
    type: "lab",
    title: "Comprehensive Metabolic Panel",
    date: "Nov 15, 2025",
    status: "high",
    summary: "Glucose levels elevated. Dietary modifications suggested.",
  },
];

const mockImageHistory: HistoryItem[] = [
  {
    id: "img-1",
    type: "image",
    title: "Chest X-Ray",
    date: "Dec 8, 2025",
    status: "review",
    summary: "Minor opacity detected in lower left lung. Recommend radiologist review.",
  },
  {
    id: "img-2",
    type: "image",
    title: "Knee MRI",
    date: "Dec 1, 2025",
    status: "normal",
    summary: "No significant abnormalities. Ligaments and cartilage appear intact.",
  },
  {
    id: "img-3",
    type: "image",
    title: "Spine X-Ray",
    date: "Nov 20, 2025",
    status: "normal",
    summary: "Normal spinal alignment. No fractures or degenerative changes.",
  },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("lab");

  const handleViewDetails = (id: string) => {
    console.log("Viewing details for:", id);
    // todo: implement navigation to detail view
  };

  const stats = {
    totalLabs: mockLabHistory.length,
    totalImages: mockImageHistory.length,
    normalCount: [...mockLabHistory, ...mockImageHistory].filter(
      (item) => item.status === "normal"
    ).length,
    reviewCount: [...mockLabHistory, ...mockImageHistory].filter(
      (item) => item.status === "review" || item.status === "high" || item.status === "low"
    ).length,
  };

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <LayoutDashboard className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
                Dashboard
              </h1>
              <p className="text-muted-foreground">
                View your analysis history and insights
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground" data-testid="stat-total-labs">{stats.totalLabs}</p>
                    <p className="text-sm text-muted-foreground">Lab Reports</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                    <Image className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground" data-testid="stat-total-images">{stats.totalImages}</p>
                    <p className="text-sm text-muted-foreground">Tagged Images</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                    <Activity className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground" data-testid="stat-normal">{stats.normalCount}</p>
                    <p className="text-sm text-muted-foreground">Normal Results</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                    <Activity className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground" data-testid="stat-review">{stats.reviewCount}</p>
                    <p className="text-sm text-muted-foreground">Need Review</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Analysis History</CardTitle>
                <CardDescription>
                  Your past lab reports and image analyses
                </CardDescription>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Link href="/lab-report">
                  <Button size="sm" variant="outline" className="gap-2" data-testid="button-new-lab">
                    <Plus className="h-4 w-4" />
                    New Lab Report
                  </Button>
                </Link>
                <Link href="/image-tagging">
                  <Button size="sm" className="gap-2" data-testid="button-new-image">
                    <Plus className="h-4 w-4" />
                    New Image
                  </Button>
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="lab" className="gap-2" data-testid="tab-lab-reports">
                  <FileText className="h-4 w-4" />
                  Lab Reports
                </TabsTrigger>
                <TabsTrigger value="image" className="gap-2" data-testid="tab-images">
                  <Image className="h-4 w-4" />
                  Tagged Images
                </TabsTrigger>
              </TabsList>

              <TabsContent value="lab">
                <div className="grid gap-4 md:grid-cols-2">
                  {mockLabHistory.map((item) => (
                    <HistoryCard
                      key={item.id}
                      {...item}
                      onClick={() => handleViewDetails(item.id)}
                    />
                  ))}
                </div>
                {mockLabHistory.length === 0 && (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No lab reports yet</p>
                    <Link href="/lab-report">
                      <Button className="mt-4" data-testid="button-upload-first-lab">
                        Upload Your First Report
                      </Button>
                    </Link>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="image">
                <div className="grid gap-4 md:grid-cols-2">
                  {mockImageHistory.map((item) => (
                    <HistoryCard
                      key={item.id}
                      {...item}
                      onClick={() => handleViewDetails(item.id)}
                    />
                  ))}
                </div>
                {mockImageHistory.length === 0 && (
                  <div className="text-center py-12">
                    <Image className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No tagged images yet</p>
                    <Link href="/image-tagging">
                      <Button className="mt-4" data-testid="button-upload-first-image">
                        Upload Your First Image
                      </Button>
                    </Link>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

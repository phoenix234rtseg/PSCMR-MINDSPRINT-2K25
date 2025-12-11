import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import FeatureCard from "@/components/FeatureCard";
import { FileText, Image, Stethoscope, ArrowRight, Activity, Heart, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Activity className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Health Insights</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground max-w-4xl" data-testid="text-hero-title">
              TriFusion
              <span className="block text-primary mt-2">AI Health Insights</span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Upload your lab reports and medical images for instant AI-powered analysis. 
              Get clear explanations and personalized lifestyle suggestions.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/lab-report">
                <Button size="lg" className="gap-2 px-8" data-testid="button-analyze-lab">
                  <FileText className="h-5 w-5" />
                  Analyze Lab Report
                </Button>
              </Link>
              <Link href="/image-tagging">
                <Button size="lg" variant="outline" className="gap-2 px-8" data-testid="button-tag-image">
                  <Image className="h-5 w-5" />
                  Tag Medical Image
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground" data-testid="text-features-title">
              What We Offer
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Advanced AI tools to help you understand your health data better
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Link href="/lab-report">
              <FeatureCard
                icon={FileText}
                title="Lab Interpreter"
                description="Upload your lab reports and get instant AI-powered interpretations with clear explanations of each metric and what they mean for your health."
              />
            </Link>
            
            <Link href="/image-tagging">
              <FeatureCard
                icon={Image}
                title="Image Tagger"
                description="Analyze X-rays, MRIs, and CT scans with AI-powered tagging. Identify regions of interest and get non-diagnostic notes for review."
              />
            </Link>
            
            <FeatureCard
              icon={Stethoscope}
              title="Symptom Insights"
              description="Describe your symptoms and receive AI-generated insights about potential causes and recommended next steps. Coming soon."
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Secure & Private</h3>
              <p className="mt-2 text-muted-foreground">
                Your health data is encrypted and never stored permanently
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                <Activity className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Instant Analysis</h3>
              <p className="mt-2 text-muted-foreground">
                Get results in seconds with our advanced AI models
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Easy to Understand</h3>
              <p className="mt-2 text-muted-foreground">
                Clear explanations written for everyone, not just doctors
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/5">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-bold text-foreground">
            Ready to get started?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Upload your first lab report or medical image and see the power of AI health insights.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="mt-8 gap-2" data-testid="button-cta-dashboard">
              Go to Dashboard
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { Header } from "@/components/Header";
import { MaturityAssessment } from "@/components/MaturityAssessment";
import { PrinciplesGrid } from "@/components/PrinciplesGrid";
import { MetricsDashboard } from "@/components/MetricsDashboard";
import { RecommendationsPanel } from "@/components/RecommendationsPanel";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Index = () => {
  const [maturityLevel, setMaturityLevel] = useState<string | null>(null);
  const [showAssessment, setShowAssessment] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {!maturityLevel && showAssessment && (
          <Alert className="bg-warning/10 border-warning animate-fade-in">
            <AlertCircle className="h-5 w-5 text-warning" />
            <AlertDescription className="text-foreground">
              <span className="font-semibold">Complete Your Maturity Assessment</span>
              <p className="text-sm mt-1 text-muted-foreground">
                Take a quick assessment to get personalized recommendations for your team.
              </p>
            </AlertDescription>
          </Alert>
        )}

        <MaturityAssessment
          onComplete={(level) => {
            setMaturityLevel(level);
            setShowAssessment(false);
          }}
        />

        {maturityLevel && (
          <div className="animate-slide-up">
            <RecommendationsPanel maturityLevel={maturityLevel} />
          </div>
        )}

        <section className="animate-fade-in">
          <h2 className="text-3xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            VIBE-RANT Principles
          </h2>
          <PrinciplesGrid maturityLevel={maturityLevel} />
        </section>

        <section className="animate-fade-in">
          <MetricsDashboard />
        </section>
      </main>
    </div>
  );
};

export default Index;

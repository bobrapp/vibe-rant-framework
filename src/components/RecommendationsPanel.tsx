import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Target, Zap } from "lucide-react";

interface RecommendationsPanelProps {
  maturityLevel: string;
}

const recommendations = {
  Express: {
    priority: "high",
    focus: "Foundation Building",
    items: [
      {
        title: "Establish Version Control",
        description: "Start with Git for all code. Use feature branches and pull requests.",
        icon: Target,
      },
      {
        title: "Implement Basic CI/CD",
        description: "Set up automated builds and deployments with GitHub Actions or similar.",
        icon: Zap,
      },
      {
        title: "Begin Testing Practice",
        description: "Write unit tests for critical paths. Aim for 50% coverage initially.",
        icon: Lightbulb,
      },
    ],
  },
  Balanced: {
    priority: "medium",
    focus: "Process Improvement",
    items: [
      {
        title: "Enhance Test Coverage",
        description: "Expand to integration and E2E tests. Target 70-80% coverage.",
        icon: Target,
      },
      {
        title: "Implement IaC",
        description: "Move infrastructure to code with Terraform or CloudFormation.",
        icon: Zap,
      },
      {
        title: "Add Monitoring",
        description: "Set up observability with logging, metrics, and alerting.",
        icon: Lightbulb,
      },
    ],
  },
  Managed: {
    priority: "low",
    focus: "Optimization & Excellence",
    items: [
      {
        title: "Feature Flagging",
        description: "Implement feature flags for safer releases and A/B testing.",
        icon: Target,
      },
      {
        title: "Advanced Security",
        description: "Add automated security scanning and compliance checks.",
        icon: Zap,
      },
      {
        title: "Performance Optimization",
        description: "Focus on reducing deployment time and improving reliability.",
        icon: Lightbulb,
      },
    ],
  },
  Elite: {
    priority: "maintain",
    focus: "Innovation & Leadership",
    items: [
      {
        title: "Continuous Innovation",
        description: "Experiment with new technologies and practices.",
        icon: Target,
      },
      {
        title: "Share Knowledge",
        description: "Document and share your practices with the community.",
        icon: Zap,
      },
      {
        title: "Mentor Others",
        description: "Help other teams adopt DevOps practices.",
        icon: Lightbulb,
      },
    ],
  },
};

export function RecommendationsPanel({ maturityLevel }: RecommendationsPanelProps) {
  const recommendation = recommendations[maturityLevel as keyof typeof recommendations];

  const priorityColors = {
    high: "destructive",
    medium: "warning",
    low: "primary",
    maintain: "success",
  };

  return (
    <Card className="shadow-glow border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">Recommended Actions</CardTitle>
            <CardDescription>
              Based on your {maturityLevel} maturity level
            </CardDescription>
          </div>
          <Badge variant="outline" className={`bg-${priorityColors[recommendation.priority as keyof typeof priorityColors]}/10 text-${priorityColors[recommendation.priority as keyof typeof priorityColors]} border-${priorityColors[recommendation.priority as keyof typeof priorityColors]}/20`}>
            {recommendation.focus}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendation.items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center mb-3 group-hover:shadow-glow transition-all">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

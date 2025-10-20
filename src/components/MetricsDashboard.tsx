import {
  TrendingUp,
  Clock,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const metrics = [
  {
    title: "Deployment Frequency",
    value: "12/day",
    change: "+45%",
    trend: "up",
    icon: TrendingUp,
    description: "How often you deploy to production",
    target: "Elite: >1/day",
  },
  {
    title: "Lead Time for Changes",
    value: "2.3 hrs",
    change: "-32%",
    trend: "improving",
    icon: Clock,
    description: "Time from commit to production",
    target: "Elite: <1 hour",
  },
  {
    title: "Change Failure Rate",
    value: "8%",
    change: "-15%",
    trend: "improving",
    icon: AlertTriangle,
    description: "Percentage of deployments causing failures",
    target: "Elite: <5%",
  },
  {
    title: "Time to Restore",
    value: "45 min",
    change: "-28%",
    trend: "improving",
    icon: RotateCcw,
    description: "Mean time to recover from incidents",
    target: "Elite: <1 hour",
  },
];

export function MetricsDashboard() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          DORA Metrics
        </h2>
        <Badge variant="outline" className="text-sm">
          Last 30 days
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const isImproving = metric.trend === "improving" || metric.trend === "up";
          
          return (
            <Card
              key={metric.title}
              className="shadow-card hover:shadow-glow transition-all animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <Badge
                    variant="secondary"
                    className={isImproving ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}
                  >
                    {metric.change}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1 bg-gradient-primary bg-clip-text text-transparent">
                  {metric.value}
                </div>
                <CardTitle className="text-base mb-2">{metric.title}</CardTitle>
                <CardDescription className="text-xs mb-2">
                  {metric.description}
                </CardDescription>
                <div className="text-xs text-muted-foreground pt-2 border-t border-border">
                  {metric.target}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

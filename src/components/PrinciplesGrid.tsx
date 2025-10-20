import { useState } from "react";
import {
  GitBranch,
  Server,
  Zap,
  FlaskConical,
  ShieldCheck,
  Bot,
  Bell,
  TestTube,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface PrinciplesGridProps {
  maturityLevel: string | null;
}

const principles = [
  {
    letter: "V",
    title: "Version Control",
    description: "All code in Git with meaningful commits and branch strategies",
    icon: GitBranch,
    color: "primary",
    details: {
      bestPractices: [
        "Use meaningful commit messages following conventional commits",
        "Implement branch protection rules",
        "Regular code reviews through pull requests",
        "Maintain a clean Git history",
      ],
      tools: ["Git", "GitHub", "GitLab", "Bitbucket"],
      metrics: ["Commit frequency", "PR merge time", "Code review coverage"],
    },
  },
  {
    letter: "I",
    title: "Infrastructure as Code",
    description: "Declarative, versioned infrastructure for consistency and auditability",
    icon: Server,
    color: "secondary",
    details: {
      bestPractices: [
        "Use declarative infrastructure definition",
        "Version control all infrastructure code",
        "Implement automated testing for IaC",
        "Use modular and reusable components",
      ],
      tools: ["Terraform", "CloudFormation", "Pulumi", "Ansible"],
      metrics: ["Infrastructure drift", "Deployment success rate", "Provisioning time"],
    },
  },
  {
    letter: "B",
    title: "Build Automation",
    description: "Automated builds and deployments with CI/CD pipelines",
    icon: Zap,
    color: "accent",
    details: {
      bestPractices: [
        "Automate build and deployment processes",
        "Implement continuous integration",
        "Use container orchestration",
        "Automated rollback mechanisms",
      ],
      tools: ["Jenkins", "GitHub Actions", "GitLab CI", "CircleCI"],
      metrics: ["Build time", "Deployment frequency", "Pipeline success rate"],
    },
  },
  {
    letter: "E",
    title: "Experimentation",
    description: "Feature flags, A/B testing, and safe rollout strategies",
    icon: FlaskConical,
    color: "success",
    details: {
      bestPractices: [
        "Implement feature flag system",
        "Use A/B testing for major changes",
        "Gradual rollouts with canary deployments",
        "Data-driven decision making",
      ],
      tools: ["LaunchDarkly", "Optimizely", "Split.io", "Unleash"],
      metrics: ["Feature adoption rate", "A/B test conversion", "Rollback frequency"],
    },
  },
  {
    letter: "R",
    title: "Reliability",
    description: "SLOs, error budgets, and resilience patterns",
    icon: ShieldCheck,
    color: "destructive",
    details: {
      bestPractices: [
        "Define and monitor SLOs",
        "Implement error budgets",
        "Use circuit breakers and retry logic",
        "Regular disaster recovery testing",
      ],
      tools: ["Prometheus", "Grafana", "PagerDuty", "Datadog"],
      metrics: ["Uptime percentage", "MTTR", "Error budget consumption"],
    },
  },
  {
    letter: "A",
    title: "Automation",
    description: "Automated testing, security scanning, and compliance checks",
    icon: Bot,
    color: "primary",
    details: {
      bestPractices: [
        "Automate repetitive tasks",
        "Implement automated security scanning",
        "Use bots for routine operations",
        "Automated compliance verification",
      ],
      tools: ["Selenium", "Jest", "Snyk", "SonarQube"],
      metrics: ["Test coverage", "Automation rate", "Security vulnerabilities"],
    },
  },
  {
    letter: "N",
    title: "Notifications & Observability",
    description: "Monitoring, alerting, and distributed tracing",
    icon: Bell,
    color: "warning",
    details: {
      bestPractices: [
        "Implement comprehensive logging",
        "Set up intelligent alerting",
        "Use distributed tracing",
        "Dashboard for key metrics",
      ],
      tools: ["ELK Stack", "Splunk", "New Relic", "Jaeger"],
      metrics: ["Alert response time", "Log coverage", "Trace completion"],
    },
  },
  {
    letter: "T",
    title: "Testing",
    description: "Comprehensive test coverage with TDD practices",
    icon: TestTube,
    color: "secondary",
    details: {
      bestPractices: [
        "Write tests before code (TDD)",
        "Maintain high test coverage",
        "Use multiple testing levels",
        "Automated test execution",
      ],
      tools: ["Jest", "PyTest", "JUnit", "Cypress"],
      metrics: ["Test coverage %", "Test execution time", "Defect detection rate"],
    },
  },
];

export function PrinciplesGrid({ maturityLevel }: PrinciplesGridProps) {
  const [selectedPrinciple, setSelectedPrinciple] = useState<typeof principles[0] | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {principles.map((principle, index) => {
          const Icon = principle.icon;
          return (
            <Card
              key={principle.letter}
              className="cursor-pointer transition-all hover:shadow-glow hover:scale-105 group animate-fade-in"
              style={{ animationDelay: `${index * 75}ms` }}
              onClick={() => setSelectedPrinciple(principle)}
            >
              <CardHeader>
                <div className={`w-12 h-12 rounded-xl bg-gradient-${principle.color} flex items-center justify-center mb-3 group-hover:shadow-glow transition-all`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">
                  {principle.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {principle.description}
                </CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      <Dialog open={!!selectedPrinciple} onOpenChange={() => setSelectedPrinciple(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          {selectedPrinciple && (
            <>
              <DialogHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-${selectedPrinciple.color} flex items-center justify-center shadow-glow`}>
                    <selectedPrinciple.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl">{selectedPrinciple.title}</DialogTitle>
                    <DialogDescription>{selectedPrinciple.description}</DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Best Practices</h3>
                  <ul className="space-y-2">
                    {selectedPrinciple.details.bestPractices.map((practice, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                        <span className="text-muted-foreground">{practice}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Recommended Tools</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedPrinciple.details.tools.map((tool) => (
                      <Badge key={tool} variant="secondary">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Key Metrics</h3>
                  <ul className="space-y-2">
                    {selectedPrinciple.details.metrics.map((metric, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                        <span className="text-muted-foreground">{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

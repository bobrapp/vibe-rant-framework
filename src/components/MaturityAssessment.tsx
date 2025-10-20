import { useState } from "react";
import { CheckCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface MaturityAssessmentProps {
  onComplete: (level: string) => void;
}

const questions = [
  {
    id: 1,
    text: "Does your team use version control for all code?",
    weight: 1,
  },
  {
    id: 2,
    text: "Do you have automated testing in place?",
    weight: 2,
  },
  {
    id: 3,
    text: "Is your infrastructure defined as code?",
    weight: 2,
  },
  {
    id: 4,
    text: "Do you have continuous integration/deployment?",
    weight: 2,
  },
  {
    id: 5,
    text: "Do you track and review production metrics?",
    weight: 1,
  },
  {
    id: 6,
    text: "Do you have automated security scanning?",
    weight: 2,
  },
  {
    id: 7,
    text: "Is feature flagging implemented in your system?",
    weight: 1,
  },
];

export function MaturityAssessment({ onComplete }: MaturityAssessmentProps) {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (questionId: number, answer: boolean) => {
    setAnswers({
      ...answers,
      [questionId]: answer,
    });
  };

  const calculateMaturity = () => {
    const totalWeight = questions.reduce((sum, q) => sum + q.weight, 0);
    const score = questions.reduce((sum, q) => {
      return sum + (answers[q.id] ? q.weight : 0);
    }, 0);
    const percentage = (score / totalWeight) * 100;

    if (percentage >= 85) return "Elite";
    if (percentage >= 65) return "Managed";
    if (percentage >= 45) return "Balanced";
    return "Express";
  };

  const handleSubmit = () => {
    const level = calculateMaturity();
    setCompleted(true);
    onComplete(level);
  };

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);
  const progress = (Object.keys(answers).length / questions.length) * 100;

  if (completed) {
    const level = calculateMaturity();
    return (
      <Card className="shadow-card animate-scale-in border-primary/20">
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-success flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle>Assessment Complete</CardTitle>
              <CardDescription>Your team's current maturity level</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            {level}
          </div>
          <p className="text-sm text-muted-foreground">
            Scroll down to see personalized recommendations and explore each principle.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Team Maturity Assessment</CardTitle>
        <CardDescription>
          Answer these questions to determine your team's current maturity level
        </CardDescription>
        <Progress value={progress} className="mt-4" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {questions.map((question, index) => (
            <div
              key={question.id}
              className="bg-muted/50 rounded-lg p-4 transition-all hover:bg-muted"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <p className="mb-3 font-medium text-foreground">{question.text}</p>
              <div className="flex space-x-3">
                <Button
                  onClick={() => handleAnswer(question.id, true)}
                  variant={answers[question.id] === true ? "default" : "outline"}
                  className={answers[question.id] === true ? "bg-success hover:bg-success/90" : ""}
                >
                  Yes
                </Button>
                <Button
                  onClick={() => handleAnswer(question.id, false)}
                  variant={answers[question.id] === false ? "default" : "outline"}
                  className={
                    answers[question.id] === false ? "bg-destructive hover:bg-destructive/90" : ""
                  }
                >
                  No
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button
          onClick={handleSubmit}
          disabled={!allAnswered}
          className="mt-6 w-full bg-gradient-primary hover:opacity-90"
          size="lg"
        >
          Complete Assessment
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
}

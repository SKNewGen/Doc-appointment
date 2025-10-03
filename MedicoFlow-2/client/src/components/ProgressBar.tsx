import { Check } from "lucide-react";

interface ProgressBarProps {
  currentStage: number;
  totalStages: number;
}

export default function ProgressBar({ currentStage, totalStages }: ProgressBarProps) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-center">
        {Array.from({ length: totalStages }, (_, i) => i + 1).map((stage, index) => (
          <div key={stage} className="flex items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all shrink-0 ${
                stage < currentStage
                  ? "bg-primary text-primary-foreground"
                  : stage === currentStage
                  ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                  : "bg-muted text-muted-foreground border-2 border-border"
              }`}
              data-testid={`progress-stage-${stage}`}
            >
              {stage < currentStage ? (
                <Check className="w-5 h-5" data-testid={`progress-check-${stage}`} />
              ) : (
                stage
              )}
            </div>
            {index < totalStages - 1 && (
              <div className="flex-1 h-0.5 mx-2">
                <div
                  className={`h-full transition-all ${
                    stage < currentStage ? "bg-primary" : "bg-border"
                  }`}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

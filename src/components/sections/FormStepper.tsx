interface FormStepperProps {
  steps: string[];
  currentStep: number;
}

export function FormStepper({ steps, currentStep }: FormStepperProps) {
  return (
    <div className="flex items-center w-full mb-2">
      {steps.map((step, i) => {
        const isComplete = i < currentStep;
        const isCurrent = i === currentStep;
        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold
                  transition-all duration-300 border-2
                  ${isComplete ? "bg-secondary border-secondary text-white" : ""}
                  ${isCurrent ? "bg-primary border-primary text-white shadow-glow-primary" : ""}
                  ${!isComplete && !isCurrent ? "bg-white border-border text-ink-faint" : ""}
                `}
              >
                {isComplete ? "✓" : i + 1}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap hidden sm:block
                  ${isCurrent ? "text-ink" : "text-ink-faint"}`}
              >
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 rounded transition-colors duration-300
                  ${isComplete ? "bg-secondary" : "bg-border"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

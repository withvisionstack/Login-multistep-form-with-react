import { useState, type ReactElement, type FormEvent } from "react";

/**
 * Hook de controle de passos do formulário
 */
export function useFormSteps(steps: ReactElement[]) {
  const [currentStep, setCurrentStep] = useState(0);

  function changeStep(index: number, e?: FormEvent) {
    if (e?.preventDefault) e.preventDefault();
    if (index < 0 || index >= steps.length) return;
    setCurrentStep(index);
  }

  return {
    currentStep,
    currentComponent: steps[currentStep],
    changeStep
  };
}

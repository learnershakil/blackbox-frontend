import React from 'react';
import { Check, Package, CreditCard, FileCheck, CheckCircle } from 'lucide-react';
import { useCheckoutStore } from '@/stores/checkoutStore';
import { cn } from '@/utils/cn';

const CheckoutSteps: React.FC = () => {
  const { currentStep, steps } = useCheckoutStore();

  const stepIcons = [Package, CreditCard, FileCheck, CheckCircle];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const Icon = stepIcons[index];
          const isActive = currentStep === index;
          const isCompleted = step.isCompleted;
          const isAccessible = isCompleted || isActive || index < currentStep;

          return (
            <React.Fragment key={step.id}>
              {/* Step */}
              <div className="flex items-center">
                <div
                  className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors",
                    isCompleted
                      ? "bg-green-500 border-green-500 text-white"
                      : isActive
                      ? "bg-blue-500 border-blue-500 text-white"
                      : isAccessible
                      ? "border-gray-300 text-gray-400"
                      : "border-gray-200 text-gray-300"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                </div>
                <div className="ml-3 hidden sm:block">
                  <p
                    className={cn(
                      "text-sm font-medium transition-colors",
                      isCompleted
                        ? "text-green-600"
                        : isActive
                        ? "text-blue-600"
                        : isAccessible
                        ? "text-gray-500"
                        : "text-gray-400"
                    )}
                  >
                    {step.title}
                  </p>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-4">
                  <div
                    className={cn(
                      "h-0.5 transition-colors",
                      isCompleted || (currentStep > index)
                        ? "bg-green-500"
                        : "bg-gray-200"
                    )}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Mobile Step Indicator */}
      <div className="mt-4 sm:hidden">
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Step {currentStep + 1} of {steps.length}
          </p>
          <p className="text-lg font-medium text-gray-900">
            {steps[currentStep]?.title}
          </p>
        </div>
      </div>
    </div>
  );
};

export { CheckoutSteps };
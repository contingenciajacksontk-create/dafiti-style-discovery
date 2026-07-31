import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CheckoutProgressProps {
  currentStep: number;
}

const steps = [
  { id: 1, name: 'Identificação' },
  { id: 2, name: 'Entrega' },
  { id: 3, name: 'Pagamento' },
];

export function CheckoutProgress({ currentStep }: CheckoutProgressProps) {
  return (
    <div className="w-full max-w-sm mx-auto mb-8">
      <div className="flex items-center">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;
          
          return (
            <div key={step.id} className="flex items-center flex-1 last:flex-none">
              {/* Step */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 text-xs font-bold',
                    isCompleted && 'bg-[#212121] text-white',
                    isActive && 'bg-[#212121] text-white',
                    !isCompleted && !isActive && 'bg-[#E0E0E0] text-[#9E9E9E]'
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                <span
                  className={cn(
                    'mt-1.5 text-[10px] font-medium whitespace-nowrap',
                    (isActive || isCompleted) ? 'text-[#212121]' : 'text-[#9E9E9E]'
                  )}
                >
                  {step.name}
                </span>
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-px mx-2 mb-6">
                  <div
                    className={cn(
                      'h-full transition-colors duration-300',
                      currentStep > step.id ? 'bg-[#212121]' : 'bg-[#E0E0E0]'
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

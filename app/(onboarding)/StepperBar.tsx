// StepperBar.tsx
interface Props { current: number; total?: number; }

export function StepperBar({ current, total = 5 }: Props) {
  const steps = [];

  for(let  i= 1; i <= total; i++) {
    steps.push(i);
  }
  return (
    <div className="flex items-center justify-between px-6 pt-2">
      {steps.map(step => (
        <div key={step} className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
            current >= step
              ? "bg-[#FF6B00] text-white shadow-md shadow-orange-500/20"
              : "bg-gray-100 text-gray-400"
          }`}>
            {step}
          </div>
          {step < total && (
            <div className={`w-12 h-0.5 ${current > step ? "bg-[#FF6B00]" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}
// page.tsx
"use client";
import { useOnboarding } from "./useOnboarding";
import { StepperBar } from "./StepperBar";
import { StepUniversity } from "./steps/StepUniversity";
import StepInterests from "./steps/StepInterests";
import StepProfile from "./steps/StepProfile";
import StepVerification from "./steps/StepVerification";
import StepComplete from "./steps/StepComplete";

const STEP_MAP = { 1: StepUniversity /* … */ };

export default function OnboardingPage() {
  const {
    step,
    data,
    update,
    toggleInterest,
    handleFileSelect,
    next,
    back,
    complete,
  } = useOnboarding();

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl border border-gray-100 shadow-2xl p-6 md:p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-black text-[#111827] tracking-tight">
            Welcome to SKUL<span className="text-[#FF6B00]">BUY</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Operating system of student commerce & life in African Campuses.
          </p>
        </div>

        <StepperBar current={step} />

        {step === 1 && (
          <StepUniversity
            selected={data.university}
            onSelect={(v) => update("university", v)}
            onNext={next}
          />
        )}
        {step === 2 && (
          <StepInterests
            selected={data.interests}
            onToggle={toggleInterest}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 3 && (
          <StepProfile
            data={data}
            onUpdate={update}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 4 && (
          <StepVerification
            file={data.idFile}
            onFileSelect={handleFileSelect}
            onNext={next}
            onBack={back}
          />
        )}
           {step === 5 && <StepComplete university={data.university} onComplete={complete} />}
      </div>
    </div>
  );
}

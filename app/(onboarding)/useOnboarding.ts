"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OnboardData, OnboardStep } from "./types";

const INITIAL_DATA: OnboardData = {
  university: "",
  interests: [],
  firstName: "",
  lastName: "",
  faculty: "Science",
  department: "",
  level: "100 Level",
  phone: "",
  idFile: null,
};

export function useOnboarding() {
  const router = useRouter();
  const [step, setStep] = useState<OnboardStep>(1);
  const [data, setData] = useState<OnboardData>(INITIAL_DATA);

  const update = <K extends keyof OnboardData>(key: K, value: OnboardData[K]) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const toggleInterest = (value: string) => 
    setData(prev => ({
    ...prev,
    interests: prev.interests.includes(value)
    ? prev.interests.filter(i => i !== value)
    : [...prev.interests, value],
  }));

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if(file && file.size <= 5 * 1024 * 1024) update("idFile", file);
  };

  const next = () => setStep(s => Math.min(s + 1, 5) as OnboardStep);
  const back = () => setStep(s => Math.max(s - 1, 1) as OnboardStep);

  const complete = () => router.replace("/dashboard");

  return {
    step, data, update, toggleInterest, handleFileSelect, next, back, complete
  }
}

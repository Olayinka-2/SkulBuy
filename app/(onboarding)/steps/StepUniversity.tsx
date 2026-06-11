import { MapPin, Check, ArrowRight } from "lucide-react";
import { UNIVERSITIES } from "../constant";

interface Props {
  selected: string;
  onSelect: (value: string) => void;
  onNext: () => void;
}

export function StepUniversity({ selected, onSelect, onNext }: Props) {
  return (
    <div className="space-y-4">
      <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 text-center">
        <h4 className="text-xs font-bold text-orange-950">Step 1: Choose University</h4>
        <p className="text-[11px] text-orange-700 mt-0.5">
          Filter deals, roommates, and off-campus lodges tailored to your school gates.
        </p>
      </div>

      <div className="space-y-2.5">
        {UNIVERSITIES.map(school => (
          <button
            key={school}
            onClick={() => onSelect(school)}
            className={`w-full text-left p-3.5 rounded-xl border text-xs font-bold flex items-center justify-between transition cursor-pointer ${
              selected === school
                ? "border-[#FF6B00] bg-orange-50/20 text-[#FF6B00]"
                : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <MapPin size={14} className="text-gray-400" />
              <span>{school}</span>
            </div>
            {selected === school && <Check size={14} className="text-[#FF6B00]" />}
          </button>
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={!selected}
        className="w-full mt-4 bg-gray-900 text-white font-bold text-xs py-3.5 rounded-xl uppercase tracking-wider flex items-center justify-center space-x-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <span>Continue</span>
        <ArrowRight size={13} />
      </button>
    </div>
  );
}
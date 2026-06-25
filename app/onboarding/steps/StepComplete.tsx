"use client";

import {Sparkles} from "lucide-react";

interface Props {
  onComplete: () => void;
  university: string
}

const StepComplete = ({onComplete, university}: Props) => {
  return (
    <div>
       <div className="text-center space-y-4 py-4 animate-scale-up">
              <div className="bg-orange-100/50 text-[#FF6B00] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 border border-orange-200 shadow-md">
                <Sparkles size={28} className="fill-current animate-pulse text-[#FF6B00]" />
              </div>

              <h4 className="text-sm font-black text-gray-900">You are All Set, Chief!</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                Welcome to SkulBuy. You have unlocked University databases surrounding **{university}**.
                Enjoy unhindered marketplace interactions, safe hostel inspection bookings, and roommate match computations.
              </p>

              <button
                type="button"
                onClick={onComplete}
                className="w-full bg-[#FF6B00] hover:bg-orange-600 text-white font-extrabold text-xs py-3.5 rounded-xl uppercase tracking-wider shadow-md shadow-orange-500/20"
              >
                Enter SkulBuy Operating System
              </button>
            </div>
    </div>
  )
}

export default StepComplete
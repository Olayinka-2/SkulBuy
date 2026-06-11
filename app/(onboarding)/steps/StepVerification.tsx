"use client";

import {ShieldCheck, User} from "lucide-react"

interface Props {
  file: File | null;
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onNext: () => void;
  onBack: () => void;
}

const StepVerification = ({file, onFileSelect, onNext, onBack}: Props) => {
  return (
    <div>
      <div className="space-y-4">
        <div className="text-center">
          <h4 className="font-bold text-xs text-gray-800">
            Step 4: Verify Student Identification Card
          </h4>
          <p className="text-[10.5px] text-gray-400 mt-1 leading-normal">
            Uploading student documents increases your **Trust Score indicator
            (TS) to 98%**, signaling maximum reputation on search parameters!
          </p>
        </div>

        {file ? (
          <div className="bg-green-50 text-green-700 text-center p-6 border border-green-100 rounded-2xl">
            <ShieldCheck
              size={28}
              className="mx-auto text-green-600 mb-1 animate-bounce"
            />
            <p className="text-xs font-bold">
              Mock Student ID card validated successfully!
            </p>
            <p className="text-[10px] text-green-600 mt-0.5">
              Trust weights recalibrated at +23% increment.
            </p>
          </div>
        ) : (
          <div className="border border-dashed border-gray-200 p-6 rounded-2xl flex flex-col items-center justify-center space-y-3 bg-gray-50 hover:bg-orange-50/10 hover:border-orange-200 transition">
            <User size={24} className="text-gray-400" />
            <div className="text-center">
              <p className="text-xs font-bold text-gray-750">
                Drag & Drop Student ID or Syllabus proof
              </p>
              <p className="text-[9px] text-gray-400 mt-1">
                Accepts PDF, Jpeg, PNG files up to 5MB
              </p>
            </div>

            <input
              type="file"
              name="file-upload"
              id="file-upload"
              hidden
              accept=".pdf,.jpg,.png"
              onChange={ onFileSelect}
            />
            <button
              onClick={() => document.getElementById("file-upload")?.click()}
              className="bg-black text-white text-[10px] font-bold py-1.5 px-3.5 rounded-lg uppercase cursor-pointer hover:bg-gray-800"
            >
              Select ID Card mockup
            </button>
          </div>
        )}

        <div className="flex gap-2.5 mt-4">
          <button
            onClick={onBack}
            className="w-1/3 bg-gray-100 text-gray-700 font-bold text-xs py-3 rounded-lg"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => {
              if (file) onNext();
            }}
            className="flex-1 bg-gray-900 text-white font-bold text-xs py-3 rounded-xl uppercase tracking-wider"
          >
            Confirm and enter platform
          </button>
        </div>
      </div>
    </div>
  );
};

export default StepVerification;

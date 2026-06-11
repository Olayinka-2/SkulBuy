import { OnboardData } from "../types";
import { FACULTIES, LEVELS } from "../constant";

interface Props {
  data: OnboardData;
  onUpdate: <K extends keyof OnboardData>(key: K, value: OnboardData[K]) => void;
  onNext: () => void;
  onBack: () => void;
}

const StepProfile = ({data, onUpdate, onNext, onBack}: Props) => {
  const canProceed = data.firstName && data.lastName && data.department && data.faculty && data.phone;
  return (
    <div>
      <div className="space-y-4">
        <div className="text-center">
          <h4 className="font-bold text-xs text-gray-800">
            Step 3: Setup student profile specifications
          </h4>
          <p className="text-[10.5px] text-gray-400">
            Provide legal or academic metrics to secure transaction
            verifications.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] text-gray-400 font-bold mb-1">
              First Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ayomide"
              value={data.firstName}
              onChange={(e) => onUpdate("firstName", e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 font-bold mb-1">
              Last Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Bakare"
              value={data.lastName}
              onChange={(e) => onUpdate("lastName", e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] text-gray-400 font-bold mb-1">
              Faculty
            </label>
            <select
              value={data.faculty}
              onChange={(e) => onUpdate("faculty", e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg text-gray-800"
            >
              {
                FACULTIES.map((faculty, index) => (
                  <option key={index} value={faculty}>{faculty}</option>
                ))
              }
            </select>
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 font-bold mb-1">
              Department
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Computer Science"
              value={data.department}
              onChange={(e) => onUpdate("department", e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] text-gray-400 font-bold mb-1">
              Academic Year Level
            </label>
            <select
              value={data.level}
              onChange={(e) => onUpdate("level", e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg text-gray-700"
            >
              {
                LEVELS.map((level, index )=> (

                  <option key={index} value={level}>{level}</option>
                ))
              }
          
            </select>
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 font-bold mb-1">
              Phone contacts *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 08123456789"
              value={data.phone}
              onChange={(e) => onUpdate("phone", e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg outline-none"
            />
          </div>
        </div>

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
              if(canProceed) {
                onNext();
              }
            }}
            className="flex-1 bg-gray-900 text-white font-bold text-xs py-3 rounded-xl uppercase tracking-wider"
          >
            Go to Verification identity
          </button>
        </div>
      </div>
    </div>
  );
};

export default StepProfile;

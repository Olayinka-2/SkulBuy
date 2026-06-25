import { INTERESTS } from "../constant";

interface Props {
  selected: string[];
  onToggle: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const StepInterests = ({ selected, onToggle, onNext, onBack }: Props) => {
  return (
    <div>
      <div className="space-y-4">
        <div className="text-center">
          <h4 className="font-bold text-xs text-gray-800">
            Step 2: Choose Interests
          </h4>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Choose your primary focus to customize recommendation widgets on
            landing feeds.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {INTERESTS.map((item) => {
            const hasInt = selected.includes(item.value);
            return (
              <button
                key={item.value}
                onClick={() => onToggle(item.value)}
                className={`text-left p-4 rounded-xl border transition ${
                  hasInt
                    ? "border-[#FF6B00] bg-orange-50/10"
                    : "border-gray-200"
                }`}
              >
                <h5
                  className={`font-bold text-xs ${hasInt ? "text-[#FF6B00]" : "text-gray-900"}`}
                >
                  {item.title}
                </h5>
                <span className="text-[10px] text-gray-400 mt-1 block leading-normal">
                  {item.desc}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex gap-2.5 mt-4">
          <button
            onClick={onBack}
            className="w-1/3 bg-gray-100 text-gray-700 font-bold text-xs py-3 rounded-xl"
          >
            Back
          </button>
          <button
            onClick={() => {
              if (selected.length > 0) {
                onNext();
              }
            }}
            className="flex-1 bg-gray-900 text-white font-bold text-xs py-3 rounded-xl uppercase tracking-wider"
          >
            Complete profile details
          </button>
        </div>
      </div>
    </div>
  );
};

export default StepInterests;

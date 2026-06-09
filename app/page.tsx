"use client";

import { useState } from "react";
import { MapPin, Check, ArrowRight, ShieldCheck, User, Sparkles, Link } from "lucide-react";
import {useRouter} from 'next/navigation';
import { steps } from "motion";

const page = () => {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [onboardStep, setOnboardStep] = useState(1);
  const [onboardUniversity, setOnboardUniversity] = useState("");
  const [onboardInterests, setOnboardInterests] = useState<string[]>([]);
  const [onboardFirstName, setOnboardFirstName] = useState("");
  const [onboardLastName, setOnboardLastName] = useState("");
  const [onboardFaculty, setOnboardFaculty] = useState("");
  const [onboardDept, setOnboardDept] = useState("");
  const [onboardLevel, setOnboardLevel] = useState("");
  const [onboardPhone, setOnboardPhone] = useState("");
  const [onboardCardVerified, setOnboardCardVerified] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const router = useRouter();

  const handleOnboardingComplete = () => {
    setIsOnboarded(true);
    router.replace("/dashboard")
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if(file && file.size <= 5 * 1024 * 1024) {
      setSelectedFile(file);
      setOnboardCardVerified(true);
    }
  }

  return (
    <div className="min-h-screen">
      <div className=" bg-[#F9FAFB] flex flex-col items-center justify-center p-4 h-screen overflow-hidden">
        <div className="bg-white w-full max-w-lg rounded-3xl border my-5 border-gray-100 shadow-2xl p-6 md:p-8 space-y-6">
          {/* Header context */}
          <div className="text-center">
            <h1 className="text-2xl font-black text-[#111827] tracking-tight">
              Welcome to SKUL<span className="text-[#FF6B00]">BUY</span>
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Operating system of student commerce & life in African Campuses.
            </p>
          </div>

          {/* Stepper bar visualizer */}
          <div className="flex items-center justify-between px-6 pt-2">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                    onboardStep >= step
                      ? "bg-[#FF6B00] text-white shadow-md shadow-orange-500/20"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {step}
                </div>
                {step < 5 && (
                  <div
                    className={`w-12 h-0.5 ${
                      onboardStep > step ? "bg-[#FF6B00]" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {onboardStep === 1 && (
            <div className="space-y-4">
              <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 mb-3 text-center">
                <h4 className="text-xs font-bold text-orange-950">
                  Step 1: Choose University Location
                </h4>
                <p className="text-[11px] text-orange-700 mt-0.5">
                  Filter deals, roommates, and off-campus lodges tailored
                  exactly to your school gates.
                </p>
              </div>

              <div className="space-y-2.5">
                {[
                  "University of Lagos (UNILAG)",
                  "University of Ibadan (UI)",
                  "Obafemi Awolowo University (OAU)",
                  "University of Nigeria, Nsukka (UNN)",
                ].map((school) => (
                  <button
                    key={school}
                    onClick={() => setOnboardUniversity(school)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs font-bold flex items-center justify-between transition cursor-pointer ${
                      onboardUniversity === school
                        ? "border-[#FF6B00] bg-orange-50/20 text-[#FF6B00]"
                        : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <MapPin size={14} className="text-gray-400" />
                      <span>{school}</span>
                    </div>
                    {onboardUniversity === school && (
                      <Check size={14} className="text-[#FF6B00]" />
                    )}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  if(!onboardUniversity) {
                    return;
                  }
                  setOnboardStep(2);
                }}
                className="w-full mt-4 bg-gray-900 text-white font-bold text-xs py-3.5 rounded-xl uppercase tracking-wider flex items-center justify-center space-x-1.5"
              >
                <span>Continue interests</span>
                <ArrowRight size={13} />
              </button>
            </div>
          )}

          {/* Step 2: Interests checklists */}
          {onboardStep === 2 && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="font-bold text-xs text-gray-800">Step 2: Choose Interests Interests</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">Choose your primary focus to customize recommendation widgets on landing feeds.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'Buy and Sell', title: 'Buy & Sell', desc: 'Cheap student accessories' },
                  { value: 'Housing', title: 'Campus Lodging', desc: 'Unilag off-campus hostels' },
                  { value: 'Services', title: 'Freelancers', desc: 'Graphic design & writing' },
                  { value: 'Community', title: 'Social boards', desc: 'Gossip, news & materials' }
                ].map(item => {
                  const hasInt = onboardInterests.includes(item.value);
                  return (
                    <button
                      key={item.value}
                      onClick={() => {
                        if (hasInt) {
                          setOnboardInterests(prev => prev.filter(x => x !== item.value));

                        } else {
                          setOnboardInterests(prev => [...prev, item.value]);

                        }
                      }}
                      className={`text-left p-4 rounded-xl border transition ${
                        hasInt ? 'border-[#FF6B00] bg-orange-50/10' : 'border-gray-200'
                      }`}
                    >
                      <h5 className={`font-bold text-xs ${hasInt ? 'text-[#FF6B00]' : 'text-gray-900'}`}>{item.title}</h5>
                      <span className="text-[10px] text-gray-400 mt-1 block leading-normal">{item.desc}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2.5 mt-4">
                <button 
                  onClick={() => setOnboardStep(1)}
                  className="w-1/3 bg-gray-100 text-gray-700 font-bold text-xs py-3 rounded-xl"
                >
                  Back
                </button>
                <button
                  onClick={() => {
                    if(onboardInterests.length === 0){
                      return;
                    } else {
                      setOnboardStep(3);
                    }
                  }}
                  className="flex-1 bg-gray-900 text-white font-bold text-xs py-3 rounded-xl uppercase tracking-wider"
                >
                  Complete profile details
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Identity profiles details forms */}
          {onboardStep === 3 && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="font-bold text-xs text-gray-800">Step 3: Setup student profile specifications</h4>
                <p className="text-[10.5px] text-gray-400">Provide legal or academic metrics to secure transaction verifications.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ayomide"
                    value={onboardFirstName}
                    onChange={(e) => setOnboardFirstName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bakare"
                    value={onboardLastName}
                    onChange={(e) => setOnboardLastName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold mb-1">Faculty</label>
                  <select 
                    value={onboardFaculty}
                    onChange={(e) => setOnboardFaculty(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg text-gray-800"
                  >
                    <option value="Science">Science</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Social Sciences">Social Sciences</option>
                    <option value="Arts">Creative Arts</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold mb-1">Department</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Computer Science"
                    value={onboardDept}
                    onChange={(e) => setOnboardDept(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold mb-1">Academic Year Level</label>
                  <select
                    value={onboardLevel}
                    onChange={(e) => setOnboardLevel(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg text-gray-700"
                  >
                    <option value="100 Level">100 Level (Freshman)</option>
                    <option value="200 Level">200 Level</option>
                    <option value="300 Level">300 Level</option>
                    <option value="400 Level">400 Level (Senior)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold mb-1">Phone contacts *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 08123456789"
                    value={onboardPhone}
                    onChange={(e) => setOnboardPhone(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2.5 mt-4">
                <button 
                  onClick={() => setOnboardStep(2)}
                  className="w-1/3 bg-gray-100 text-gray-700 font-bold text-xs py-3 rounded-lg"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setOnboardStep(4)}
                  className="flex-1 bg-gray-900 text-white font-bold text-xs py-3 rounded-xl uppercase tracking-wider"
                >
                  Go to Verification identity
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Verification uploads Mock */}
          {onboardStep === 4 && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="font-bold text-xs text-gray-800">Step 4: Verify Student Identification Card</h4>
                <p className="text-[10.5px] text-gray-400 mt-1 leading-normal">
                  Uploading student documents increases your **Trust Score indicator (TS) to 98%**, signaling maximum reputation on search parameters!
                </p>
              </div>

              {onboardCardVerified ? (
                <div className="bg-green-50 text-green-700 text-center p-6 border border-green-100 rounded-2xl">
                  <ShieldCheck size={28} className="mx-auto text-green-600 mb-1 animate-bounce" />
                  <p className="text-xs font-bold">Mock Student ID card validated successfully!</p>
                  <p className="text-[10px] text-green-600 mt-0.5">Trust weights recalibrated at +23% increment.</p>
                </div>
              ) : (
                <div className="border border-dashed border-gray-200 p-6 rounded-2xl flex flex-col items-center justify-center space-y-3 bg-gray-50 hover:bg-orange-50/10 hover:border-orange-200 transition">
                  <User size={24} className="text-gray-400" />
                  <div className="text-center">
                    <p className="text-xs font-bold text-gray-750">Drag & Drop Student ID or Syllabus proof</p>
                    <p className="text-[9px] text-gray-400 mt-1">Accepts PDF, Jpeg, PNG files up to 5MB</p>
                  </div>
                  
                  <input type="file" name="file-upload" id="file-upload" hidden accept=".pdf,.jpg,.png"  onChange={handleFileSelect}/>
                  <button
                    onClick={() => document.getElementById('file-upload')?.click()}
                    className="bg-black text-white text-[10px] font-bold py-1.5 px-3.5 rounded-lg uppercase cursor-pointer hover:bg-gray-800"
                  >
                    Select ID Card mockup
                  </button>
                </div>
              )}

              <div className="flex gap-2.5 mt-4">
                <button 
                  onClick={() => setOnboardStep(3)}
                  className="w-1/3 bg-gray-100 text-gray-700 font-bold text-xs py-3 rounded-lg"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {if(selectedFile) setOnboardStep(5);}}
                  className="flex-1 bg-gray-900 text-white font-bold text-xs py-3 rounded-xl uppercase tracking-wider"
                >
                  Confirm and enter platform
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Completed */}
          {onboardStep === 5 && (
            <div className="text-center space-y-4 py-4 animate-scale-up">
              <div className="bg-orange-100/50 text-[#FF6B00] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 border border-orange-200 shadow-md">
                <Sparkles size={28} className="fill-current animate-pulse text-[#FF6B00]" />
              </div>

              <h4 className="text-sm font-black text-gray-900">You are All Set, Chief!</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                Welcome to SkulBuy. You have unlocked University databases surrounding **{onboardUniversity}**.
                Enjoy unhindered marketplace interactions, safe hostel inspection bookings, and roommate match computations.
              </p>

              <button
                type="button"
                onClick={handleOnboardingComplete}
                className="w-full bg-[#FF6B00] hover:bg-orange-600 text-white font-extrabold text-xs py-3.5 rounded-xl uppercase tracking-wider shadow-md shadow-orange-500/20"
              >
                Enter SkulBuy Operating System
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default page;

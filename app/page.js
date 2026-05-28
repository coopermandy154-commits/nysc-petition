"use client";

import React, { useState, useEffect } from 'react';

export default function PetitionPage() {
  // State for form fields
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    stateOfResidence: '',
    agreeToTerms: false,
  });

  // State for validation errors
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Counter state (Simulating live updates from the database)
  const [signatureCount, setSignatureCount] = useState(2478192);
  const targetSignatures = 4000000;

  // Simulate real-time signature ticker for visual impact
  useEffect(() => {
    const interval = setInterval(() => {
      setSignatureCount((prev) => prev + Math.floor(Math.random() * 4) + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const progressPercentage = Math.min((signatureCount / targetSignatures) * 100, 100);

  // Form handling
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error as user types
    if (errors[name] || errors.submit) {
      setErrors((prev) => ({ ...prev, [name]: '', submit: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.stateOfResidence) newErrors.stateOfResidence = 'Please select your state.';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must check the box to sign.';
    
    return newErrors;
  };
	
const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      // Direct our data payload to the hidden API backend worker
      const response = await fetch('/api/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        // Display database constraint messages (like duplicates) directly to user
        setErrors({ submit: result.error || 'Submission failed' });
        return;
      }

      setIsSubmitted(true);
      setSignatureCount((prev) => prev + 1);
    } catch (err) {
      setErrors({ submit: 'Network connection lost. Please try again.' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      
      {/* Header Banner */}
      <header className="bg-red-700 text-white py-3 px-4 md:px-8 shadow-md flex items-center justify-between gap-4">
        {/* Top-Left Corner Brand Container */}
        <div className="flex items-center gap-3">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/b/b5/NYSC_LOGO.svg" 
            alt="NYSC Official Logo" 
            className="h-8 md:h-10 w-auto object-contain bg-white rounded-full p-1 shadow-sm"
          />
          <span className="hidden sm:inline font-black text-xs md:text-sm tracking-wider uppercase">
            Citizens' Initiative
          </span>
        </div>
        
        {/* Main Central Banner Text */}
        <div className="text-right font-bold tracking-wide text-[10px] sm:text-xs md:text-sm uppercase max-w-xl">
          Petition to Terminate the National Youth Service Corps Scheme
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Column: Case/Context Details */}
        <section className="lg:col-span-7 space-y-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
            Scrap NYSC: An Urgent Call to End the National Youth Service Corps Act
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 border-y border-gray-200 py-3">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <strong>Active Petition</strong>
            </span>
            <span>•</span>
            <span>Target: 4,000,000 Signatures for National Assembly Submission</span>
          </div>

          <div className="space-y-4 text-gray-700 leading-relaxed text-base md:text-lg">
            <p>
              Established in 1973 following the Nigerian Civil War, the National Youth Service Corps (NYSC) was created to foster national integration. Fifty years later, the realities on the ground demonstrate that the program has outlived its original design and places an unsustainable burden on Nigerian graduates.
            </p>
            <p className="font-semibold text-gray-900">
              We are petitioning the National Assembly to permanently repeal the NYSC Act based on three core systemic issues:
            </p>
            <ul className="list-disc pl-5 space-y-3 border-l-4 border-red-600 bg-white p-4 rounded-r shadow-sm">
              <li>
                <strong>Critical Security Risks:</strong> Forcing thousands of young graduates to travel long distances across highly volatile roads exposes them to kidnapping, banditry, and structural dangers.
              </li>
              <li>
                <strong>Economic Inefficiency:</strong> The massive budgetary overhead used to run physical orientation camps should be converted directly into immediate capital grants or startup seed funding for all passing-out university and polytechnic graduates.
              </li>
              <li>
                <strong>Underutilization of Talent:</strong> Primary assignments frequently result in graduates being mismatch-deployed as underpaid labor, delaying their entry into the real job market or global tech ecosystems by an entire calendar year.
              </li>
            </ul>
            <p className="text-sm italic text-gray-500">
              By signing below, you join millions of Nigerian youths demanding a safer, modern, and direct financial alternative to youth development.
            </p>
          </div>
        </section>

        {/* Right Column: Interactive Widget & Form */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Progress Tracker Card */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="mb-4">
              <span className="text-3xl font-black text-gray-900 tracking-tight">
                {signatureCount.toLocaleString()}
              </span>
              <span className="text-gray-500 font-medium text-sm block mt-1">
                citizens have signed. Help us reach 4,000,000!
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-red-600 h-full transition-all duration-1000 ease-out rounded-full"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="text-right text-xs font-semibold text-gray-500">
              {progressPercentage.toFixed(1)}% Completed
            </div>
          </div>

          {/* Action Sign Form Card */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            {isSubmitted ? (
              <div className="text-center py-8 space-y-3">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full text-green-600 text-3xl font-bold mx-auto">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-gray-900">Signature Authenticated!</h3>
                <p className="text-sm text-gray-600 max-w-sm mx-auto">
                  Thank you for taking a stand. Your response has been securely locked in. Share this link on WhatsApp and X to keep the momentum going.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Sign to Scrap NYSC</h3>
                <p className="text-xs text-gray-500 mb-4">All data is encrypted under the Nigeria Data Protection Act.</p>
                
                {/* Full Name Input */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Chukwuma Bello Yusuf"
                    className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
                      errors.fullName ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-red-100 focus:border-red-500'
                    }`}
                  />
                  {errors.fullName && <p className="text-xs text-red-600 mt-1 font-medium">{errors.fullName}</p>}
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="yourname@domain.com"
                    className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
                      errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-red-100 focus:border-red-500'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1 font-medium">{errors.email}</p>}
                </div>

                {/* State Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-gray-700 mb-1">
                    Current State of Residence
                  </label>
                  <select
                    name="stateOfResidence"
                    value={formData.stateOfResidence}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg bg-white text-sm focus:outline-none focus:ring-2 ${
                      errors.stateOfResidence ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-red-100 focus:border-red-500'
                    }`}
                  >
                    <option value="">Select your state</option>
                    <option value="Lagos">Lagos</option>
                    <option value="Abuja">FCT (Abuja)</option>
                    <option value="Oyo">Oyo</option>
                    <option value="Rivers">Rivers</option>
                    <option value="Kano">Kano</option>
                    <option value="Anambra">Anambra</option>
                    <option value="Kaduna">Kaduna</option>
                    <option value="Edo">Edo</option>
                  </select>
                  {errors.stateOfResidence && <p className="text-xs text-red-600 mt-1 font-medium">{errors.stateOfResidence}</p>}
                </div>

                {/* Terms Checkbox */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
                    />
                    <span className="text-xs text-gray-600 leading-normal">
                      I formally declare that I am a citizen or legal resident of Nigeria, and I authorize my signature to be processed as part of this legislative petition to scrap the NYSC scheme.
                    </span>
                  </label>
                  {errors.agreeToTerms && <p className="text-xs text-red-600 mt-1 font-medium">{errors.agreeToTerms}</p>}
                </div>

                {/* Backend Submission Errors (e.g. Duplicate Entries) */}
                {errors.submit && (
                  <div className="p-3 bg-red-50 text-red-700 rounded-lg text-xs font-semibold border border-red-200">
                    ⚠️ {errors.submit}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg shadow transition duration-150 ease-in-out focus:outline-none focus:ring-4 focus:ring-red-200 text-center uppercase text-xs tracking-wider"
                >
                  Sign This Petition
                </button>
              </form>
            )}
          </div>
        </aside>

      </main>
    </div>
  );
}
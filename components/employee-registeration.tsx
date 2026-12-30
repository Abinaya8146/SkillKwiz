"use client";

import { useState, type FormEvent } from "react";
import { Upload } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [otpMessage, setOtpMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onNext();
  };

  return (
    <div className="text-white">
      <h1 className="mb-3 text-center text-3xl font-semibold">
        Employee Registration
      </h1>
      <p className="mb-8 text-center text-sm text-gray-200">
        Demo registration: details are not saved and OTP verification is unavailable.
      </p>

      <form className="space-y-6" onSubmit={handleSubmit} onReset={() => setOtpMessage("")}>
        <div>
          <label htmlFor="employee-first-name" className="mb-2 block">Name</label>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              id="employee-first-name"
              name="firstName"
              type="text"
              placeholder="First Name"
              autoComplete="given-name"
              required
              className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <input
              aria-label="Last Name"
              name="lastName"
              type="text"
              placeholder="Last Name"
              autoComplete="family-name"
              required
              className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="employee-email" className="mb-2 block">Email</label>
          <div className="flex">
            <input
              id="employee-email"
              name="email"
              type="email"
              placeholder="Enter Email"
              autoComplete="email"
              required
              className="min-w-0 flex-1 rounded-l bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOtpMessage("OTP delivery is unavailable in this demo; no code was sent.")}
              className="rounded-r bg-[#333333] px-4 py-3 text-white hover:bg-[#444444]"
            >
              Get OTP
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="employee-phone" className="mb-2 block">Phone</label>
          <div className="flex">
            <input
              id="employee-phone"
              name="phone"
              type="tel"
              placeholder="Enter Phone No."
              autoComplete="tel"
              required
              className="min-w-0 flex-1 rounded-l bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOtpMessage("OTP delivery is unavailable in this demo; no code was sent.")}
              className="rounded-r bg-[#333333] px-4 py-3 text-white hover:bg-[#444444]"
            >
              Get OTP
            </button>
          </div>
        </div>

        {otpMessage && <p role="status" className="text-sm text-yellow-200">{otpMessage}</p>}

        <div>
          <label htmlFor="employee-resume" className="mb-2 block">Upload Resume (optional)</label>
          <label
            htmlFor="employee-resume"
            className="flex w-full cursor-pointer items-center rounded bg-[#333333] px-4 py-3 text-white hover:bg-[#444444]"
          >
            <Upload className="mr-2 h-5 w-5" />
            <span>Upload your Resume</span>
          </label>
          <input
            id="employee-resume"
            name="resume"
            type="file"
            className="sr-only"
            accept=".pdf,.doc,.docx"
          />
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button
            type="submit"
            className="rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-10 py-2 text-white hover:opacity-90"
          >
            Submit
          </button>
          <button
            type="reset"
            className="rounded bg-[#333333] px-10 py-2 text-white hover:bg-[#444444]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

"use client";

import { useState, type FormEvent } from "react";

interface EmployerRegistrationProps {
  onSubmit: () => void;
}

export default function EmployerRegistration({
  onSubmit,
}: EmployerRegistrationProps) {
  const [otpMessage, setOtpMessage] = useState("");
  const [authorized, setAuthorized] = useState<"yes" | "no" | "">("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <div className="text-white">
      <h1 className="mb-3 text-center text-3xl font-semibold">
        Employer Registration
      </h1>
      <p className="mb-8 text-center text-sm text-gray-200">
        Demo registration: details are not saved and OTP verification is unavailable.
      </p>

      <form
        className="space-y-6"
        onSubmit={handleSubmit}
        onReset={() => {
          setAuthorized("");
          setOtpMessage("");
        }}
      >
        <div>
          <label htmlFor="employer-first-name" className="mb-2 block">Name</label>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              id="employer-first-name"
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
          <label htmlFor="employer-company" className="mb-2 block">Company</label>
          <input
            id="employer-company"
            name="company"
            type="text"
            placeholder="Enter Company Name"
            autoComplete="organization"
            required
            className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="employer-email" className="mb-2 block">Email</label>
          <div className="flex">
            <input
              id="employer-email"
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
          <label htmlFor="employer-phone" className="mb-2 block">Phone</label>
          <div className="flex">
            <input
              id="employer-phone"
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

        <fieldset>
          <legend className="mb-2">Are you authorized to pay?</legend>
          <div className="mb-4 flex items-center space-x-6">
            <label className="flex items-center">
              <input
                type="radio"
                name="authorized"
                value="yes"
                className="mr-2"
                onChange={() => setAuthorized("yes")}
                checked={authorized === "yes"}
                required
              />
              Yes
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="authorized"
                value="no"
                className="mr-2"
                onChange={() => setAuthorized("no")}
                checked={authorized === "no"}
                required
              />
              No
            </label>
          </div>
          {authorized === "yes" && (
            <input
              name="authorizationDetails"
              type="text"
              placeholder="Authorization Details"
              required
              className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          )}
        </fieldset>

        <div>
          <label htmlFor="employer-department" className="mb-2 block">Department</label>
          <select
            id="employer-department"
            name="department"
            required
            defaultValue="Human Resources"
            className="w-full appearance-none rounded bg-[#333333] px-4 py-3 text-white focus:outline-none"
          >
            <option>Human Resources</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Sales</option>
            <option>Finance</option>
          </select>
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

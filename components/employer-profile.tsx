"use client";

import { useState, type FormEvent } from "react";
import { Edit } from "lucide-react";
import Image from "next/image";

interface EmployerDetails {
  name: string;
  company: string;
  department: string;
  phone: string;
}

const initialDetails: EmployerDetails = {
  name: "Robert Jane",
  company: "Amazon",
  department: "Human Resource",
  phone: "6380101407",
};

export default function EmployerProfile() {
  const [details, setDetails] = useState(initialDetails);
  const [draft, setDraft] = useState(initialDetails);
  const [isEditing, setIsEditing] = useState(false);

  const startEditing = () => {
    setDraft(details);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraft(details);
    setIsEditing(false);
  };

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDetails(draft);
    setIsEditing(false);
  };

  return (
    <div className="text-white">
      <div className="flex flex-col items-center gap-8 rounded-lg bg-white/10 p-6 md:flex-row md:items-start">
        <div className="h-40 w-40 shrink-0 overflow-hidden rounded-full bg-gradient-to-b from-gray-300 to-gray-400">
          <Image
            src="/images/aboutpage/Venugopal.png"
            alt="Professional corporate headshot"
            width={160}
            height={160}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="w-full flex-1">
          {isEditing ? (
            <form className="space-y-4" onSubmit={saveProfile}>
              <label className="block">
                <span className="mb-1 block">Name</span>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(event) =>
                    setDraft({ ...draft, name: event.target.value })
                  }
                  required
                  className="w-full rounded bg-white px-3 py-2 text-gray-900"
                />
              </label>
              <label className="block">
                <span className="mb-1 block">Company</span>
                <input
                  type="text"
                  value={draft.company}
                  onChange={(event) =>
                    setDraft({ ...draft, company: event.target.value })
                  }
                  required
                  className="w-full rounded bg-white px-3 py-2 text-gray-900"
                />
              </label>
              <label className="block">
                <span className="mb-1 block">Department</span>
                <input
                  type="text"
                  value={draft.department}
                  onChange={(event) =>
                    setDraft({ ...draft, department: event.target.value })
                  }
                  required
                  className="w-full rounded bg-white px-3 py-2 text-gray-900"
                />
              </label>
              <label className="block">
                <span className="mb-1 block">Contact No</span>
                <input
                  type="tel"
                  value={draft.phone}
                  onChange={(event) =>
                    setDraft({ ...draft, phone: event.target.value })
                  }
                  required
                  className="w-full rounded bg-white px-3 py-2 text-gray-900"
                />
              </label>
              <p className="text-sm text-gray-200">
                Demo profile: saved changes apply to this page only.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="rounded bg-[#00bcd4] px-5 py-2 font-semibold text-white hover:bg-[#00a5bb]"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="rounded border border-white/60 px-5 py-2 font-semibold text-white hover:bg-white/10"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="flex items-start justify-between gap-4">
                <h1 className="mb-2 text-4xl font-bold">{details.name}</h1>
                <button
                  type="button"
                  onClick={startEditing}
                  aria-label="Edit profile"
                  className="text-white hover:text-blue-200"
                >
                  <Edit className="h-6 w-6" />
                </button>
              </div>
              <h2 className="mb-4 text-2xl">{details.company}</h2>
              <div className="space-y-2">
                <p className="text-lg">
                  <span className="font-medium">Department : </span>
                  {details.department}
                </p>
                <p className="text-lg">
                  <span className="font-medium">Contact No : </span>
                  {details.phone}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// "use client";

// import { useState } from "react";
// import { Search, MapPin } from "lucide-react";

// export default function EmployerCandidateList() {
//   const [selectedGender, setSelectedGender] = useState<
//     "male" | "female" | "both"
//   >("male");
//   const [selectedSkills, setSelectedSkills] = useState<string[]>(["C#"]);

//   const toggleSkill = (skill: string) => {
//     if (selectedSkills.includes(skill)) {
//       setSelectedSkills(selectedSkills.filter((s) => s !== skill));
//     } else {
//       setSelectedSkills([...selectedSkills, skill]);
//     }
//   };

//   const candidates = [
//     {
//       id: 1,
//       name: "K. Pradeep Kishor",
//       initial: "P",
//       company: "SkillKwizz",
//       skills: ["C#", "Java", "SQL"],
//       percentile: 85,
//       location: "Bangalore",
//       color: "bg-green-600",
//     },
//     {
//       id: 2,
//       name: "Manoj",
//       initial: "M",
//       company: "SkillKwizz",
//       skills: ["C#", "Java", "SQL"],
//       percentile: 85,
//       location: "Bangalore",
//       color: "bg-yellow-600",
//     },
//     {
//       id: 3,
//       name: "Kasiro",
//       initial: "M",
//       company: "SkillKwizz",
//       skills: ["C#", "Java", "SQL"],
//       percentile: 85,
//       location: "Bangalore",
//       color: "bg-teal-600",
//     },
//     {
//       id: 4,
//       name: "Ravi",
//       initial: "R",
//       company: "SkillKwizz",
//       skills: ["C#", "Java", "SQL"],
//       percentile: 85,
//       location: "Bangalore",
//       color: "bg-blue-800",
//     },
//   ];

//   return (
//     <div className="text-white">
//       {/* Search Bar */}
//       <div className="bg-[#1a2b4a] rounded-full overflow-hidden mb-6">
//         <div className="grid grid-cols-4">
//           <div className="col-span-1 flex items-center px-4 py-3 border-r border-gray-600">
//             <Search className="w-5 h-5 mr-2 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Candidate Email ID/Phone/Skill"
//               className="bg-transparent w-full focus:outline-none text-white"
//             />
//           </div>
//           <div className="flex items-center px-4 py-3 border-r border-gray-600">
//             <MapPin className="w-5 h-5 mr-2 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Location"
//               className="bg-transparent w-full focus:outline-none text-white"
//             />
//           </div>
//           <div className="flex items-center px-4 py-3 border-r border-gray-600">
//             <div className="relative w-full">
//               <select className="w-full bg-transparent appearance-none focus:outline-none text-white">
//                 <option value="">Job Family</option>
//                 <option value="software">Software Development</option>
//                 <option value="data">Data Science</option>
//                 <option value="design">Design</option>
//               </select>
//               <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
//                 <svg
//                   className="w-5 h-5 text-white"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M19 9l-7 7-7-7"
//                   ></path>
//                 </svg>
//               </div>
//             </div>
//           </div>
//           <div className="flex items-center justify-between px-4 py-3">
//             <button className="text-white hover:text-gray-300">Clear</button>
//             <button className="bg-[#00bcd4] text-white px-6 py-1 rounded-full hover:bg-[#00a5bb]">
//               Search
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-4 gap-6">
//         {/* Filter Section */}
//         <div className="col-span-1">
//           <div className="bg-[#4a63b3] rounded-lg overflow-hidden">
//             <div className="bg-[#4a63b3] p-4 text-xl font-medium">Filter</div>

//             <div className="border-t border-blue-400 p-4">
//               <h3 className="text-lg mb-3">Gender</h3>
//               <div className="space-y-2">
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     id="male"
//                     checked={
//                       selectedGender === "male" || selectedGender === "both"
//                     }
//                     onChange={() =>
//                       setSelectedGender(
//                         selectedGender === "female" ? "both" : "male"
//                       )
//                     }
//                     className="w-4 h-4 mr-2"
//                   />
//                   <label htmlFor="male">Male</label>
//                 </div>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     id="female"
//                     checked={
//                       selectedGender === "female" || selectedGender === "both"
//                     }
//                     onChange={() =>
//                       setSelectedGender(
//                         selectedGender === "male" ? "both" : "female"
//                       )
//                     }
//                     className="w-4 h-4 mr-2"
//                   />
//                   <label htmlFor="female">Female</label>
//                 </div>
//               </div>
//             </div>

//             <div className="border-t border-blue-400 p-4">
//               <h3 className="text-lg mb-3">Skills</h3>
//               <div className="space-y-2">
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     id="csharp"
//                     checked={selectedSkills.includes("C#")}
//                     onChange={() => toggleSkill("C#")}
//                     className="w-4 h-4 mr-2"
//                   />
//                   <label htmlFor="csharp">C#</label>
//                 </div>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     id="java"
//                     checked={selectedSkills.includes("Java")}
//                     onChange={() => toggleSkill("Java")}
//                     className="w-4 h-4 mr-2"
//                   />
//                   <label htmlFor="java">Java</label>
//                 </div>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     id="sql"
//                     checked={selectedSkills.includes("SQL")}
//                     onChange={() => toggleSkill("SQL")}
//                     className="w-4 h-4 mr-2"
//                   />
//                   <label htmlFor="sql">SQL</label>
//                 </div>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     id="python"
//                     checked={selectedSkills.includes("Python")}
//                     onChange={() => toggleSkill("Python")}
//                     className="w-4 h-4 mr-2"
//                   />
//                   <label htmlFor="python">Python</label>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Candidate List */}
//         <div className="col-span-3 space-y-4">
//           {candidates.map((candidate) => (
//             <div key={candidate.id} className="bg-[#4a63b3]/80 rounded-lg p-4">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center">
//                   <div
//                     className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-2xl font-bold mr-4`}
//                   >
//                     {candidate.initial}
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-medium">{candidate.name}</h3>
//                     <p className="text-gray-300">{candidate.company}</p>
//                     <div className="flex items-center mt-1">
//                       <p className="text-sm">
//                         Skills: {candidate.skills.join(", ")}
//                       </p>
//                       <div className="mx-4 h-4 border-l border-gray-400"></div>
//                       <p className="text-sm">
//                         Percentile Score: {candidate.percentile}
//                       </p>
//                       <div className="mx-4 h-4 border-l border-gray-400"></div>
//                       <div className="flex items-center">
//                         <MapPin className="w-4 h-4 mr-1" />
//                         <p className="text-sm">{candidate.location}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//                 <button className="bg-[#00bcd4] text-white px-4 py-2 rounded-lg hover:bg-[#00a5bb]">
//                   View Report
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";
import { Search, MapPin, X, Download, FileText } from "lucide-react";

interface Candidate {
  id: number;
  name: string;
  initial: string;
  company: string;
  skills: string[];
  percentile: number;
  location: string;
  gender: "male" | "female";
  jobFamily: string;
  color: string;
}

const candidates: Candidate[] = [
  {
    id: 1,
    name: "K. Pradeep Kishor",
    initial: "P",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "Manoj",
    initial: "M",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    color: "bg-yellow-600",
  },
  {
    id: 3,
    name: "Kasiro",
    initial: "K",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "female",
    jobFamily: "software",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Ravi",
    initial: "R",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    color: "bg-blue-800",
  },
];

export default function EmployerCandidateList() {
  const [selectedGender, setSelectedGender] = useState<string[]>(["male"]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>(["C#"]);

  const [searchInput, setSearchInput] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [jobFamilyInput, setJobFamilyInput] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [jobFamilyQuery, setJobFamilyQuery] = useState("");

  const [selectedCandidate, setSelectedCandidate] =
    useState<Candidate | null>(null);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill]
    );
  };

  const toggleGender = (gender: string) => {
    setSelectedGender((previous) =>
      previous.includes(gender)
        ? previous.filter((item) => item !== gender)
        : [...previous, gender]
    );
  };

  const handleSearch = () => {
    setSearchQuery(searchInput.trim().toLowerCase());
    setLocationQuery(locationInput.trim().toLowerCase());
    setJobFamilyQuery(jobFamilyInput);
  };

  const handleClear = () => {
    setSearchInput("");
    setLocationInput("");
    setJobFamilyInput("");

    setSearchQuery("");
    setLocationQuery("");
    setJobFamilyQuery("");

    setSelectedGender(["male"]);
    setSelectedSkills(["C#"]);
  };

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      !searchQuery ||
      candidate.name.toLowerCase().includes(searchQuery) ||
      candidate.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery)
      );

    const matchesLocation =
      !locationQuery ||
      candidate.location.toLowerCase().includes(locationQuery);

    const matchesJobFamily =
      !jobFamilyQuery || candidate.jobFamily === jobFamilyQuery;

    const matchesGender =
      selectedGender.length === 0 ||
      selectedGender.includes(candidate.gender);

    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.every((skill) => candidate.skills.includes(skill));

    return (
      matchesSearch &&
      matchesLocation &&
      matchesJobFamily &&
      matchesGender &&
      matchesSkills
    );
  });

const downloadReport = (candidate: Candidate) => {
  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(0, 65, 141);
  doc.rect(0, 0, pageWidth, 42, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(23);
  doc.text("SkillKwiz", 20, 20);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Candidate Assessment Report", 20, 31);

  // Candidate details
  doc.setTextColor(40, 40, 40);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Candidate Details", 20, 58);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  const details = [
    `Candidate ID: ${candidate.id}`,
    `Candidate Name: ${candidate.name}`,
    `Company: ${candidate.company}`,
    `Location: ${candidate.location}`,
    `Report Date: ${new Date().toLocaleDateString("en-IN")}`,
  ];

  let y = 70;

  details.forEach((detail) => {
    doc.text(detail, 20, y);
    y += 10;
  });

  // Assessment details
  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Assessment Details", 20, y);

  y += 12;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  doc.text("Skills:", 20, y);

  const skillsLines = doc.splitTextToSize(
    candidate.skills.join(", "),
    130
  );

  doc.text(skillsLines, 45, y);

  y += Math.max(10, skillsLines.length * 7);

  doc.text(`Percentile Score: ${candidate.percentile}%`, 20, y);

  // Score highlight
  y += 15;
  doc.setFillColor(235, 243, 255);
  doc.roundedRect(20, y, pageWidth - 40, 30, 3, 3, "F");

  doc.setTextColor(0, 65, 141);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);

  doc.text(
    `Assessment Score: ${candidate.percentile}%`,
    pageWidth / 2,
    y + 19,
    { align: "center" }
  );

  // Disclaimer
  y += 45;
  doc.setTextColor(100, 100, 100);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);

  const disclaimer = doc.splitTextToSize(
    "Note: This is a demonstration report generated using sample candidate data. It does not represent a verified assessment result.",
    pageWidth - 40
  );

  doc.text(disclaimer, 20, y);

  // Footer
  doc.setFont("helvetica", "normal");
  doc.text("Generated by SkillKwiz", pageWidth / 2, 285, {
    align: "center",
  });

  const fileName = candidate.name.replace(/[^a-zA-Z0-9]/g, "_");

  doc.save(`SkillKwiz_Report_${fileName}.pdf`);
};
//   const downloadReport = (candidate: Candidate) => {
//     const report = `
// SKILLKWIZ - SAMPLE CANDIDATE REPORT
// ===================================

// Candidate Name: ${candidate.name}
// Candidate ID: ${candidate.id}
// Company: ${candidate.company}
// Location: ${candidate.location}

// ASSESSMENT DETAILS
// ------------------
// Skills: ${candidate.skills.join(", ")}
// Percentile Score: ${candidate.percentile}%

// REPORT STATUS
// -------------
// This is a sample demonstration report.
// It does not represent a verified assessment result.

// Generated by SkillKwiz
// `;

//     const blob = new Blob([report], {
//       type: "text/plain;charset=utf-8",
//     });

//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");

//     link.href = url;
//     link.download = `SkillKwiz_Report_${candidate.name.replace(
//       /[^a-zA-Z0-9]/g,
//       "_"
//     )}.txt`;

//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);

//     URL.revokeObjectURL(url);
//   };

  return (
    <div className="text-white">

      {/* Search Section */}
      <div className="mb-6 rounded-2xl bg-[#1a2b4a] p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">

          <div className="flex items-center rounded-lg border border-gray-600 px-3 py-3">
            <Search className="mr-2 h-5 w-5 shrink-0 text-gray-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="Candidate Name / Skill"
              className="w-full bg-transparent text-white outline-none placeholder:text-gray-400"
            />
          </div>

          <div className="flex items-center rounded-lg border border-gray-600 px-3 py-3">
            <MapPin className="mr-2 h-5 w-5 shrink-0 text-gray-400" />
            <input
              type="text"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="Location"
              className="w-full bg-transparent text-white outline-none placeholder:text-gray-400"
            />
          </div>

          <select
            value={jobFamilyInput}
            onChange={(e) => setJobFamilyInput(e.target.value)}
            className="rounded-lg border border-gray-600 bg-[#1a2b4a] px-3 py-3 text-white outline-none"
          >
            <option value="">All Job Families</option>
            <option value="software">Software Development</option>
            <option value="data">Data Science</option>
            <option value="design">Design</option>
          </select>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg px-4 py-2 text-white transition hover:bg-white/10"
            >
              Clear
            </button>

            <button
              type="button"
              onClick={handleSearch}
              className="flex-1 rounded-lg bg-[#00bcd4] px-5 py-2 font-semibold text-white transition hover:bg-[#00a5bb]"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Filters and Candidate List */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">

        {/* Filter Section */}
        <div className="md:col-span-1">
          <div className="overflow-hidden rounded-xl bg-[#4a63b3]">

            <div className="p-4 text-xl font-semibold">
              Filter
            </div>

            {/* Gender Filter */}
            <div className="border-t border-blue-400 p-4">
              <h3 className="mb-3 text-lg font-medium">Gender</h3>

              {["male", "female"].map((gender) => (
                <label
                  key={gender}
                  className="mb-3 flex cursor-pointer items-center gap-2 capitalize"
                >
                  <input
                    type="checkbox"
                    checked={selectedGender.includes(gender)}
                    onChange={() => toggleGender(gender)}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  {gender}
                </label>
              ))}
            </div>

            {/* Skills Filter */}
            <div className="border-t border-blue-400 p-4">
              <h3 className="mb-3 text-lg font-medium">Skills</h3>

              {["C#", "Java", "SQL", "Python"].map((skill) => (
                <label
                  key={skill}
                  className="mb-3 flex cursor-pointer items-center gap-2"
                >
                  <input
                    type="checkbox"
                    checked={selectedSkills.includes(skill)}
                    onChange={() => toggleSkill(skill)}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="space-y-4 md:col-span-3">

          <p className="text-sm text-gray-300">
            Showing {filteredCandidates.length} candidate(s)
          </p>

          {filteredCandidates.length > 0 ? (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="rounded-xl bg-[#4a63b3]/90 p-4 shadow-md"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${candidate.color} text-xl font-bold`}
                    >
                      {candidate.initial}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold">
                        {candidate.name}
                      </h3>

                      <p className="text-sm text-gray-300">
                        {candidate.company}
                      </p>

                      <p className="mt-2 text-sm">
                        Skills: {candidate.skills.join(", ")}
                      </p>

                      <p className="mt-1 text-sm">
                        Percentile Score: {candidate.percentile}%
                      </p>

                      <div className="mt-1 flex items-center text-sm">
                        <MapPin className="mr-1 h-4 w-4" />
                        {candidate.location}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCandidate(candidate);
                    }}
                    className="rounded-lg bg-[#00bcd4] px-5 py-2 font-semibold text-white transition hover:bg-[#00a5bb]"
                  >
                    View Report
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-xl bg-[#4a63b3]/80 p-8 text-center">
              <p className="text-lg font-medium">No candidates found.</p>
              <p className="mt-2 text-sm text-gray-200">
                Try changing your search or filter options.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Candidate Report Popup */}
      {selectedCandidate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 py-6"
          onClick={() => setSelectedCandidate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-title"
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 text-gray-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCandidate(null)}
              aria-label="Close report"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-full bg-blue-100 p-3">
                <FileText className="h-7 w-7 text-[#00418d]" />
              </div>

              <div>
                <h2 id="report-title" className="text-xl font-bold">
                  Candidate Report
                </h2>
                <p className="text-sm text-gray-500">
                  SkillKwiz Sample Assessment
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-xl bg-gray-50 p-4">
              <div>
                <p className="text-sm text-gray-500">Candidate Name</p>
                <p className="font-semibold">
                  {selectedCandidate.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Company</p>
                <p className="font-semibold">
                  {selectedCandidate.company}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Skills</p>
                <p className="font-semibold">
                  {selectedCandidate.skills.join(", ")}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-semibold">
                  {selectedCandidate.location}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Percentile Score</p>
                <p className="text-2xl font-bold text-[#00418d]">
                  {selectedCandidate.percentile}%
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs text-gray-500">
              This is a demonstration report using sample candidate data.
              It is not a verified assessment result.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => downloadReport(selectedCandidate)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#00418d] px-4 py-3 font-semibold text-white transition hover:bg-[#00336f]"
              >
                <Download className="h-5 w-5" />
                Download Report
              </button>

              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 hover:bg-gray-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

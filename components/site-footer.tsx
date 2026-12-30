// export default function Footer() {
//   return (
//     <footer className="bg-[#003b8e] text-white">
//       <div className="max-w-7xl mx-auto px-6 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {/* About Us Column */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">About Us</h3>
//             <p className="text-sm mb-4">
//               SkillKwiz is at the forefront of transforming recruitment with
//               innovative assessment solutions and best-in-class support.
//             </p>
//             <div className="text-sm">
//               <a href="/contact" className="hover:underline">
//                 Contact
//               </a>
//               <span className="mx-2">|</span>
//               <a href="/sales" className="hover:underline">
//                 Sales
//               </a>
//             </div>
//           </div>

//           {/* Quick Links Column */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <a href="/" className="hover:underline">
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a href="/about" className="hover:underline">
//                   About Us
//                 </a>
//               </li>
//               <li>
//                 <a href="/services" className="hover:underline">
//                   Services
//                 </a>
//               </li>
//               <li>
//                 <a href="/resources" className="hover:underline">
//                   Resources
//                 </a>
//               </li>
//               <li>
//                 <a href="/investors" className="hover:underline">
//                   Investors
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Contact Info Column */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
//             <div className="space-y-2 text-sm">
//               <p>
//                 <span className="block">Address: 5th Block,</span>
//                 <span className="block">Jayanagar, Bangalore 560041</span>
//               </p>
//               <p>
//                 Email:{" "}
//                 <a href="mailto:info@skillkwiz.com" className="hover:underline">
//                   info@skillkwiz.com
//                 </a>
//               </p>
//               <p>
//                 Phone:{" "}
//                 <a href="tel:+919740377330" className="hover:underline">
//                   +91-9740377330
//                 </a>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Copyright Bar */}
//       <div className="border-t border-blue-700">
//         <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-center">
//           Copyright © 2025
//         </div>
//       </div>
//     </footer>
//   );
// }

"use client";

import { jsPDF } from "jspdf";

export default function Footer() {
  const downloadResource = (fileName: string, title: string, summary: string) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFillColor(11, 47, 98);
    doc.rect(0, 0, pageWidth, 38, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("SkillKwiz", 18, 19);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(title, 18, 30);

    doc.setTextColor(40, 40, 40);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(title, 18, 56);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const paragraphs = [
      summary,
      "SkillKwiz helps organizations evaluate skills and make informed hiring and development decisions.",
      "This sample resource is provided for demonstration purposes. Contact info@skillkwiz.com for further information.",
    ];
    let y = 68;
    paragraphs.forEach((paragraph) => {
      const lines = doc.splitTextToSize(paragraph, pageWidth - 36);
      if (y + lines.length * 7 > 275) {
        doc.addPage();
        y = 24;
      }
      doc.text(lines, 18, y);
      y += lines.length * 7 + 10;
    });

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(9);
    doc.text("SkillKwiz | skillkwiz.com", 18, 286);
    doc.save(fileName);
  };

  const blueLink =
    "text-blue-300 hover:text-white hover:underline transition-colors";

  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* About Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>

            <p className="text-sm mb-4 leading-relaxed">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>

            <div className="text-sm">
              <a href="mailto:info@skillkwiz.com" className={blueLink}>Contact</a>
              <span className="mx-2">|</span>
              <a
                href="mailto:info@skillkwiz.com?subject=Sales%20Inquiry"
                className={blueLink}
              >
                Sales
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-2 text-sm">
              <li><a href="/" className={blueLink}>Home</a></li>
              <li><a href="/about" className={blueLink}>About Us</a></li>
              <li><a href="/services" className={blueLink}>Services</a></li>
              <li><a href="/#download-resources" className={blueLink}>Resources</a></li>
            </ul>
          </div>

          {/* Contact and Downloads */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>

            <div className="space-y-2 text-sm">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>

              <p>
                Email:{" "}
                <a href="mailto:info@skillkwiz.com" className={blueLink}>
                  info@skillkwiz.com
                </a>
              </p>

              <p>
                Phone:{" "}
                <a href="tel:+919740377330" className={blueLink}>
                  +91-9740377330
                </a>
              </p>
            </div>

            <div id="download-resources" className="mt-5 scroll-mt-24">
              <h3 className="font-semibold mb-3">Download Resources</h3>

              <div className="flex flex-col items-start gap-2">
                <button
                  onClick={() =>
                    downloadResource(
                      "SkillKwiz_Company_Profile.pdf",
                      "Company Profile",
                      "An overview of SkillKwiz and its skill assessment and recruitment solutions."
                    )
                  }
                  className={blueLink}
                >
                  Download Company Profile
                </button>

                <button
                  onClick={() =>
                    downloadResource(
                      "SkillKwiz_Assessment_Guide.pdf",
                      "Assessment Guide",
                      "A practical overview of preparing for and completing a skills assessment."
                    )
                  }
                  className={blueLink}
                >
                  Download Assessment Guide
                </button>

                <button
                  onClick={() =>
                    downloadResource(
                      "SkillKwiz_Recruitment_Guide.pdf",
                      "Recruitment Guide",
                      "Guidance for using skill evidence to support candidate screening and recruitment."
                    )
                  }
                  className={blueLink}
                >
                  Download Recruitment Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-blue-700">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-center">
          Copyright © 2025 SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

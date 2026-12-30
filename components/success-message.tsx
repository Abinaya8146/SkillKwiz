// "use client";

// import { CheckCircle } from "lucide-react";

// interface SuccessMessageProps {
//   title: string;
//   message: string;
//   buttonText: string;
//   onContinue: () => void;
// }

// export default function SuccessMessage({
//   title,
//   message,
//   buttonText,
//   onContinue,
// }: SuccessMessageProps) {
//   return (
//     <div className="text-center text-white">
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
//           <CheckCircle className="w-12 h-12 text-green-500" />
//         </div>
//       </div>

//       <h2 className="text-3xl font-semibold mb-4">{title}</h2>
//       <p className="text-gray-300 mb-8 max-w-md mx-auto">{message}</p>

//       <button
//         onClick={onContinue}
//         className="px-10 py-3 rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
//       >
//         {buttonText}
//       </button>
//     </div>
//   );
// }

"use client";

import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
  onClose: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
  onClose,
}: SuccessMessageProps) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
    >
      <div className="relative w-full max-w-md animate-[popup_0.3s_ease-out] rounded-2xl bg-white p-8 text-center shadow-2xl">

        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <h2
          id="success-title"
          className="mb-3 text-2xl font-bold text-gray-900"
        >
          {title}
        </h2>

        <p className="mx-auto mb-7 max-w-sm text-gray-600">
          {message}
        </p>

        <div className="flex flex-col-reverse justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-8 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-8 py-3 font-semibold text-white transition hover:opacity-90"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

// "use client";

// import type React from "react";

// import { useState } from "react";
// import { Mail, Lock, Eye, EyeOff } from "lucide-react";

// interface LoginFormProps {
//   onLogin: (userType: "employer" | "employee") => void;
// }

// export default function LoginForm({ onLogin }: LoginFormProps) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [userType, setUserType] = useState<"employer" | "employee">("employee");
//   const [showPassword, setShowPassword] = useState(false);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // In a real app, you would validate credentials here
//     onLogin(userType);
//   };

//   return (
//     <div className="text-white">
//       <h1 className="text-3xl font-semibold text-center mb-2">Login</h1>
//       <p className="text-center text-gray-300 mb-8">
//         Sign in to access your account
//       </p>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* User Type Selection */}
//         <div className="grid grid-cols-2 gap-4 mb-6">
//           <button
//             type="button"
//             onClick={() => setUserType("employee")}
//             className={`flex items-center justify-center py-3 px-6 rounded-md text-white ${
//               userType === "employee"
//                 ? "bg-gradient-to-r from-blue-500 to-blue-600"
//                 : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
//             }`}
//           >
//             <span className="mr-2">👤</span> Employee
//           </button>
//           <button
//             type="button"
//             onClick={() => setUserType("employer")}
//             className={`flex items-center justify-center py-3 px-6 rounded-md text-white ${
//               userType === "employer"
//                 ? "bg-gradient-to-r from-blue-500 to-blue-600"
//                 : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
//             }`}
//           >
//             <span className="mr-2">👤</span> Employer
//           </button>
//         </div>

//         {/* Email Field */}
//         <div>
//           <label htmlFor="email" className="block mb-2">
//             Email
//           </label>
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//               <Mail className="w-5 h-5 text-gray-400" />
//             </div>
//             <input
//               id="email"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none"
//               required
//             />
//           </div>
//         </div>

//         {/* Password Field */}
//         <div>
//           <label htmlFor="password" className="block mb-2">
//             Password
//           </label>
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//               <Lock className="w-5 h-5 text-gray-400" />
//             </div>
//             <input
//               id="password"
//               type={showPassword ? "text" : "password"}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter your password"
//               className="w-full bg-[#333333] rounded pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none"
//               required
//             />
//             <button
//               type="button"
//               className="absolute inset-y-0 right-0 flex items-center pr-3"
//               onClick={() => setShowPassword(!showPassword)}
//             >
//               {showPassword ? (
//                 <EyeOff className="w-5 h-5 text-gray-400" />
//               ) : (
//                 <Eye className="w-5 h-5 text-gray-400" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Forgot Password */}
//         <div className="text-right">
//           <a href="#" className="text-blue-400 hover:text-blue-300 text-sm">
//             Forgot Password?
//           </a>
//         </div>

//         {/* Login Button */}
//         <button
//           type="submit"
//           className="w-full py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
//         >
//           Login
//         </button>

//         {/* Sign Up Link */}
//         <div className="text-center mt-4">
//           <p className="text-gray-300">
//             Don't have an account?{" "}
//             <a href="#" className="text-blue-400 hover:text-blue-300">
//               Sign Up
//             </a>
//           </p>
//         </div>
//       </form>
//     </div>
//   );
// }

"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { Mail, Lock, Eye, EyeOff, UserPlus } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("mode") === "signup") {
      setIsSignUp(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (isSignUp) {
      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }

      if (password.length < 6) {
        setMessage("Password must contain at least 6 characters.");
        return;
      }

      onLogin(userType);
      return;
    }

    onLogin(userType);
  };

  return (
    <div className="text-white">
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-center text-xs text-gray-300">
          Demo mode: credentials are not authenticated or saved.
        </p>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center gap-3 rounded-lg py-4 text-lg font-medium ${
              userType === "employee"
                ? "bg-[#425e9f] shadow-lg"
                : "bg-[#555f75]"
            }`}
          >
            <span className="text-[#f6c648]">●</span>
            Employee
          </button>

          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center gap-3 rounded-lg py-4 text-lg font-medium ${
              userType === "employer"
                ? "bg-[#425e9f] shadow-lg"
                : "bg-[#555f75]"
            }`}
          >
            <span className="text-[#f6c648]">●</span>
            Employer
          </button>
        </div>

        <div>
          <label htmlFor="email" className="mb-3 block text-xl">Email</label>
          <div className="relative">
            <Mail className="absolute left-5 top-1/2 w-6 h-6 -translate-y-1/2 text-gray-200" />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full rounded-lg bg-[#333333] py-5 pl-14 pr-4 text-xl text-white placeholder:text-gray-200"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="mb-3 block text-xl">Password</label>
          <div className="relative">
            <Lock className="absolute left-5 top-1/2 w-6 h-6 -translate-y-1/2 text-gray-200" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg bg-[#333333] py-5 pl-14 pr-12 text-xl text-white placeholder:text-gray-200"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-200"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
        </div>

        {isSignUp && (
          <div>
            <label htmlFor="confirmPassword" className="block mb-2">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white"
              required
            />
          </div>
        )}

        {message && (
          <p role="alert" className="text-center text-yellow-300 text-sm">
            {message}
          </p>
        )}

        {!isSignUp && (
          <div className="text-right">
            <button
              type="button"
              onClick={() => setMessage("Please contact the administrator to reset your password.")}
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              Forgot Password?
            </button>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
        >
          {isSignUp ? "Create Account" : "Login"}
        </button>

        <div className="text-center">
          <p className="text-gray-300">
            {isSignUp
              ? "Already have an account? "
              : "Don't have an account? "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setMessage("");
                setConfirmPassword("");
              }}
              className="text-blue-400 hover:text-blue-300 font-semibold"
            >
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}

// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { Menu, X } from "lucide-react";
// import { useState } from "react";
// import { usePathname } from "next/navigation";

// export default function SiteHeader() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };
//   const pathname = usePathname();

//   return (
//     <div className="w-full fixed top-0 left-0 z-50">
//       <nav className="flex flex-col w-full md:w-4/5 lg:w-3/5 xl:w-1/2 mx-auto bg-[#335f92] text-white rounded-b-3xl">
//         <div className="flex items-center px-4 py-2">
//           {/* Logo */}
//           <Link
//             href="/"
//             className={`md:hidden relative group py-4 px-2 text-sm lg:text-base transition-all ${
//               pathname === "/" ? "text-yellow-400 font-semibold" : "text-white"
//             }`}
//           >
//             <div className="relative flex items-center">
//               <div className="w-auto h-10 flex items-center justify-start">
//                 <Image
//                   src="/images/logo.png"
//                   alt="SkillKwiz Logo"
//                   width={100}
//                   height={30}
//                   className="w-auto h-auto max-h-12 object-contain"
//                   style={{ maxWidth: "100%" }}
//                 />
//               </div>
//             </div>
//           </Link>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden text-white focus:outline-none z-20"
//             onClick={toggleMenu}
//             aria-label="Toggle menu"
//           >
//             {isMenuOpen ? (
//               <X className="h-6 w-6" />
//             ) : (
//               <Menu className="h-6 w-6" />
//             )}
//           </button>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex md:items-center md:justify-center md:flex-1">
//             <Link
//               href="/"
//               className={`relative group py-4 px-2 text-sm lg:text-base md:px-4 transition-all ${
//                 pathname === "/"
//                   ? "text-yellow-400 font-semibold"
//                   : "text-white"
//               }`}
//             >
//               <div className="relative flex items-center">
//                 <div className="w-auto h-10 flex items-center justify-start">
//                   <Image
//                     src="/images/logo.png"
//                     alt="SkillKwiz Logo"
//                     width={100}
//                     height={30}
//                     className="w-auto h-auto max-h-12 object-contain"
//                     style={{ maxWidth: "100%" }}
//                   />
//                 </div>
//               </div>
//             </Link>

//             <Link
//               href="/"
//               className={`relative group py-4 px-2 text-sm md:px-4 lg:text-base transition-all ${
//                 pathname === "/"
//                   ? "text-yellow-400 font-semibold"
//                   : "text-white"
//               }`}
//             >
//               <span>Home</span>
//               <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
//             </Link>
//             <Link
//               href="/about"
//               className={`relative group py-4 px-2 text-sm md:px-4 lg:text-base transition-all ${
//                 pathname === "/about"
//                   ? "text-yellow-400 font-semibold"
//                   : "text-white"
//               }`}
//             >
//               <span>About Us</span>
//               <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
//             </Link>
//             <Link
//               href="/services"
//               className={`relative group py-4 px-2 text-sm md:px-4 lg:text-base transition-all ${
//                 pathname === "/services"
//                   ? "text-yellow-400 font-semibold"
//                   : "text-white"
//               }`}
//             >
//               <span>Services</span>
//               <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
//             </Link>
//             <Link
//               href="/blog"
//               className={`relative group py-4 px-2 text-sm md:px-4 lg:text-base transition-all ${
//                 pathname === "/blog"
//                   ? "text-yellow-400 font-semibold"
//                   : "text-white"
//               }`}
//             >
//               <span>Blog</span>
//               <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
//             </Link>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl absolute top-0 left-0 w-full pt-16 shadow-lg transition-all duration-300 ease-in-out">
//             <Link
//               href="/"
//               className="text-white relative group py-3 text-lg w-full text-center"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <span>Home</span>
//               <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
//             </Link>
//             <Link
//               href="/about"
//               className="text-white relative group py-3 text-lg w-full text-center"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <span>About Us</span>
//               <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
//             </Link>
//             <Link
//               href="/services"
//               className="text-white relative group py-3 text-lg w-full text-center"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <span>Services</span>
//               <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
//             </Link>
//             <Link
//               href="/blog"
//               className="text-white relative group py-3 text-lg w-full text-center"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <span>Blog</span>
//               <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
//             </Link>
//           </div>
//         )}
//       </nav>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav className="relative mx-auto flex h-[92px] w-[calc(100%-8px)] items-center justify-start rounded-b-[36px] bg-[#335f92] text-white shadow-lg md:h-[132px]">

        {/* Logo and Brand Name */}
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="ml-3 flex shrink-0 items-center md:ml-[37px]"
        >
          <span className="flex h-[58px] w-[240px] items-center gap-2 rounded-md bg-white px-2 py-1 shadow-sm md:h-[72px] md:w-[292px]">
            <Image
              src="/images/logo.png"
              alt="SkillKwiz Logo"
              width={150}
              height={50}
              priority
              className="h-[50px] w-[80px] shrink-0 object-fill md:h-[68px] md:w-[108px]"
            />

            <span className="flex min-w-0 flex-col whitespace-nowrap">
              <span className="font-serif text-[20px] font-extrabold leading-tight tracking-[0.12em] text-[#5b236f] md:text-[27px]">
                SkillKwiz
              </span>
              <span className="text-[10px] leading-tight text-[#333333] md:text-[13px]">
                How much do you know?
              </span>
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="ml-auto hidden items-center gap-5 lg:flex lg:pr-8 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-3 text-sm font-medium transition-colors lg:text-base ${
                pathname === link.href
                  ? "text-yellow-400"
                  : "text-white hover:text-yellow-300"
              }`}
            >
              {link.name}

              <span
                className={`absolute bottom-1 left-0 h-0.5 w-full origin-left bg-yellow-400 transition-transform duration-300 ${
                  pathname === link.href
                    ? "scale-x-100"
                    : "scale-x-0 hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
          <Link
            href="/services?mode=signup"
            className="rounded-full bg-[#F6C648] px-5 py-2.5 text-sm font-bold text-[#0b2f62] transition hover:bg-white"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="ml-auto mr-4 rounded-md p-2 text-white hover:bg-white/10 lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col rounded-b-2xl bg-[#0b2f62] py-3 shadow-lg lg:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`px-6 py-3 text-center font-medium transition hover:bg-white/10 ${
                  pathname === link.href
                    ? "text-yellow-400"
                    : "text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/services?mode=signup"
              onClick={() => setIsMenuOpen(false)}
              className="mx-6 mt-2 rounded-full bg-[#F6C648] px-6 py-3 text-center font-bold text-[#0b2f62] transition hover:bg-white"
            >
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}


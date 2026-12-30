// import React from 'react';
// import { Link } from 'react-router-dom';
// import { IMAGES } from '../data/showroomData';
// import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

// export default function Footer({ onShowToast }) {
//   return (
//     <footer className="bg-[#1C1B19] text-[#F7F5F0] pt-14 pb-10">
//       <div className="max-w-7xl mx-auto px-5 sm:px-8">
//         <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
//           <div className="md:col-span-4">
//             {/* <div className="bg-[#F7F5F0] inline-block px-3 py-1.5 mb-4">
//               <img src={IMAGES.logo} alt="Moonlight Spaces" className="h-9 w-auto object-contain mix-blend-multiply" />
              
//             </div> */}
//             {/* Direct light text on a dark footer (recommended for a cleaner look) */}
// <Link
//   to="/"
//   className="group inline-flex flex-col justify-center select-none text-[#F7F5F0] mb-4"
//   aria-label="Moonlight Spaces Home"
// >
//   <span
//     style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
//     className="text-[26px] leading-[0.85] tracking-[-0.02em] font-normal flex items-baseline"
//   >
//     <span>M</span>
//     <span>o</span>
//     <span className="-ml-[0.14em]">o</span>
//     <span>nlight</span>
//   </span>

//   <span
//     style={{ fontFamily: "'Montserrat', sans-serif" }}
//     className="text-[8px] uppercase tracking-[0.34em] text-[#F7F5F0]/70 group-hover:text-[#9A7B4F] transition-colors mt-1 pl-[1.9em]"
//   >
//     Spaces
//   </span>
// </Link>
//             <p className="text-xs text-[#F7F5F0]/70 leading-relaxed max-w-xs">
//               Where Imagination Comes to Light — Bespoke Luxury Upholstery &amp; Architectural Cabinetry.
//             </p>
//           </div>

//           <div className="md:col-span-4">
//             <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-3">Pages</p>
//             <ul className="grid grid-cols-2 gap-y-2 text-xs text-[#F7F5F0]/80">
//               <li><Link to="/" className="hover:text-[#9A7B4F] transition-colors">Home</Link></li>
//               <li><Link to="/collection" className="hover:text-[#9A7B4F] transition-colors">Collection</Link></li>
//               <li><Link to="/projects" className="hover:text-[#9A7B4F] transition-colors">Projects</Link></li>
//               <li><Link to="/workshop" className="hover:text-[#9A7B4F] transition-colors">Workshop</Link></li>
//               <li><Link to="/finishes" className="hover:text-[#9A7B4F] transition-colors">Finishes</Link></li>
//               <li><Link to="/about" className="hover:text-[#9A7B4F] transition-colors">About</Link></li>
//               <li><Link to="/contact" className="hover:text-[#9A7B4F] transition-colors">Contact</Link></li>
//             </ul>
//           </div>

//           <div className="md:col-span-4">
//             <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-3">Newsletter Sign-Up</p>
//             <p className="text-xs text-[#F7F5F0]/70 mb-3">Receive seasonal In-Stock updates and workshop dispatches.</p>
//             <form
//               onSubmit={e => {
//                 e.preventDefault();
//                 const input = e.target.querySelector('input');
//                 onShowToast(`Subscribed ${input.value} to Moonlight Spaces Journal.`);
//                 e.target.reset();
//               }}
//               className="flex"
//             >
//               <input
//                 type="email"
//                 required
//                 placeholder="Your email address"
//                 aria-label="Newsletter email"
//                 className="flex-1 px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#9A7B4F]"
//               />
//               <button
//                 type="submit"
//                 className="px-4 py-2.5 bg-[#9A7B4F] text-xs uppercase tracking-[0.16em] text-[#F7F5F0] hover:bg-[#7E633D] transition-colors"
//               >
//                 Join
//               </button>
//             </form>
//           </div>
//         </div>

//         <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F7F5F0]/55">
//           <p>&copy; Moonlight Spaces. All Rights Reserved.</p>
//           <p>Where Imagination Comes to Light</p>
//         </div>
//       </div>
//     </footer>
//   );
// }


import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

// Yahan client ke real social profile URLs daal dena
const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/moonlight_spaces?evlk=N203cjlwOGIyZXZh', icon: Instagram },
  { name: 'Facebook', href: 'https://www.facebook.com/people/Moonlight-Spaces/61596620665496/?ref=pl_edit_xav_ig_profile_page&target=1479657208561811', icon: Facebook },
  // { name: 'X (Twitter)', href: 'https://x.com/', icon: Twitter },
  // { name: 'LinkedIn', href: 'https://linkedin.com/', icon: Linkedin }
];

export default function Footer({ onShowToast }) {
  return (
    <footer className="bg-[#1C1B19] text-[#F7F5F0] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* 1. Brand Column */}
          <div className="md:col-span-4">
            <Link
              to="/"
              className="group inline-flex flex-col justify-center select-none text-[#F7F5F0] mb-4"
              aria-label="Moonlight Spaces Home"
            >
              <span
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                className="text-[26px] leading-[0.85] tracking-[-0.02em] font-normal flex items-baseline"
              >
                <span>M</span>
                <span>o</span>
                <span className="-ml-[0.14em]">o</span>
                <span>nlight</span>
              </span>

              <span
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-[8px] uppercase tracking-[0.34em] text-[#F7F5F0]/70 group-hover:text-[#9A7B4F] transition-colors mt-1 pl-[1.9em]"
              >
                Spaces
              </span>
            </Link>
            <p className="text-xs text-[#F7F5F0]/70 leading-relaxed max-w-xs">
              Where Imagination Comes to Light — Bespoke Luxury Upholstery &amp; Architectural Cabinetry.
            </p>
          </div>

          {/* 2. Pages Column */}
          <div className="md:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-3">Pages</p>
            <ul className="space-y-2 text-xs text-[#F7F5F0]/80">
              <li><Link to="/" className="hover:text-[#9A7B4F] transition-colors">Home</Link></li>
              <li><Link to="/collection" className="hover:text-[#9A7B4F] transition-colors">Collection</Link></li>
              <li><Link to="/projects" className="hover:text-[#9A7B4F] transition-colors">Projects</Link></li>
              <li><Link to="/workshop" className="hover:text-[#9A7B4F] transition-colors">Workshop</Link></li>
              <li><Link to="/finishes" className="hover:text-[#9A7B4F] transition-colors">Finishes</Link></li>
              <li><Link to="/about" className="hover:text-[#9A7B4F] transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-[#9A7B4F] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* 3. Follow Us (Social Links) Column */}
          <div className="md:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-3">Follow Us</p>
            <ul className="space-y-2.5 text-xs text-[#F7F5F0]/80">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#9A7B4F] transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Newsletter Column */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-3">Newsletter Sign-Up</p>
            <p className="text-xs text-[#F7F5F0]/70 mb-3">Stay Inspired. Discover Our Latest Designs, New Collections, Exclusive Updates, and Design Insights.</p>
            <form
              onSubmit={e => {
                e.preventDefault();
                const input = e.target.querySelector('input');
                onShowToast(`Subscribed ${input.value} to Moonlight Spaces Journal.`);
                e.target.reset();
              }}
              className="flex"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                aria-label="Newsletter email"
                className="flex-1 px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#9A7B4F]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#9A7B4F] text-xs uppercase tracking-[0.16em] text-[#F7F5F0] hover:bg-[#7E633D] transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F7F5F0]/55">
          <p>&copy; Moonlight Spaces. All Rights Reserved.</p>
          <p>Where Imagination Comes to Light</p>
        </div>
      </div>
    </footer>
    
  );
}
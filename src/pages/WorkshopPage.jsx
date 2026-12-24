// import React, { useState } from 'react';
// import { Compass, Layers, Sparkles, Award } from 'lucide-react';
// import { DISCIPLINES, IMAGES } from '../data/showroomData';

// export default function WorkshopPage() {
//   const [activeDiscipline, setActiveDiscipline] = useState('carpentry');
//   const current = DISCIPLINES.find(d => d.id === activeDiscipline) || DISCIPLINES[0];

//   return (
//     <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
//             {/* Left Side: Accordion Stages + Brief */}
//             <div className="lg:col-span-5 bg-[#F7F5F0] text-[#1C1B19] border border-white/10">
//               {DISCIPLINES.map(d => {
//                 const active = d.id === activeDiscipline;
//                 return (
//                   <div key={d.id} className="border-b border-[#1C1B19]/12 last:border-b-0">
//                     <button
//                       type="button"
//                       onClick={() => setActiveDiscipline(active ? null : d.id)}
//                       aria-expanded={active}
//                       className={`w-full text-left px-4 py-3.5 flex items-center justify-between transition-colors ${
//                         active ? 'bg-[#1C1B19] text-[#F7F5F0]' : 'hover:bg-[#EFECE4] text-[#1C1B19]'
//                       }`}
//                     >
//                       <span className="flex items-center gap-3">
//                         <span className={`text-[11px] tracking-[0.18em] ${active ? 'text-[#9A7B4F]' : 'text-[#635E56]'}`}>
//                           {d.number}
//                         </span>
//                         <span className="font-serif text-xl">{d.title}</span>
//                       </span>
//                       <span className="text-xs opacity-70">{active ? '—' : '+'}</span>
//                     </button>

//                     {active && (
//                       <div className="px-5 py-4 bg-white border-t border-[#1C1B19]/10">
//                         <p className="text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] mb-1.5">
//                           {d.lead}
//                         </p>
//                         <p className="text-sm text-[#635E56] leading-relaxed">
//                           {d.body}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             {/* Right Side: Workshop Image Only */}
//             <div className="lg:col-span-7 lg:sticky lg:top-28">
//               <div className="aspect-[16/9] overflow-hidden bg-black/30">
//                 <img
//                   src={IMAGES.workshop}
//                   alt="Master craftsman hand-upholstering a timber frame in the Moonlight Spaces workshop"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             </div>
//           </div>
//     // <div>
//     //   <section className="py-12 lg:py-20 bg-[#1C1B19] text-[#F7F5F0]">
//     //     <div className="max-w-7xl mx-auto px-5 sm:px-8">
//     //       <div className="max-w-2xl mb-12">
//     //         <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">Moonlight Spaces Atelier</p>
//     //         <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight">
//     //           Six Craft Disciplines Under One Roof
//     //         </h1>
//     //         <p className="text-sm text-[#F7F5F0]/75 mt-4 leading-relaxed">
//     //           Carpenters, upholsterers, pattern cutters, spring-makers, metalworkers, and finishers work side by side—giving specifiers complete control over quality, programme, and finish.
//     //         </p>
//     //       </div>

//     //       <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
//     //         <div className="lg:col-span-5 bg-[#F7F5F0] text-[#1C1B19] border border-white/10">
//     //           {DISCIPLINES.map(d => {
//     //             const active = d.id === activeDiscipline;
//     //             return (
//     //               <button
//     //                 key={d.id}
//     //                 type="button"
//     //                 onClick={() => setActiveDiscipline(d.id)}
//     //                 className={`w-full text-left px-4 py-3.5 border-b border-[#1C1B19]/12 flex items-center justify-between transition-colors ${
//     //                   active ? 'bg-[#1C1B19] text-[#F7F5F0]' : 'hover:bg-[#EFECE4] text-[#1C1B19]'
//     //                 }`}
//     //               >
//     //                 <span className="flex items-center gap-3">
//     //                   <span className={`text-[11px] tracking-[0.18em] ${active ? 'text-[#9A7B4F]' : 'text-[#635E56]'}`}>
//     //                     {d.number}
//     //                   </span>
//     //                   <span className="font-serif text-xl">{d.title}</span>
//     //                 </span>
//     //                 <span className="text-xs opacity-70">{active ? '—' : '+'}</span>
//     //               </button>
//     //             );
//     //           })}
//     //         </div>

//     //         <div className="lg:col-span-7 flex flex-col gap-6">
//     //           <div className="aspect-[16/9] overflow-hidden bg-black/30">
//     //             <img
//     //               src={IMAGES.workshop}
//     //               alt="Master craftsman hand-upholstering a timber frame in the Moonlight Spaces workshop"
//     //               className="w-full h-full object-cover"
//     //             />
//     //           </div>
//     //           <div className="p-6 sm:p-8 border border-white/15 bg-white/[0.03]">
//     //             <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">{current.lead}</p>
//     //             <h2 className="font-serif text-3xl text-[#F7F5F0] mb-3">{current.title}</h2>
//     //             <p className="text-sm text-[#F7F5F0]/80 leading-relaxed">{current.body}</p>
//     //           </div>
//     //         </div>
//     //       </div>
//     //     </div>
//     //   </section>

//     //   <section className="py-16 max-w-7xl mx-auto px-5 sm:px-8">
//     //     <div className="mb-10">
//     //       <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">How We Work</p>
//     //       <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1B19]">From Sketch to Installation</h2>
//     //     </div>
//     //     <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//     //       {[
//     //         { icon: Compass, step: '01 · Consultation', desc: 'Review architectural drawings, site tolerances, and desired comfort profile.' },
//     //         { icon: Layers, step: '02 · CAD & Sampling', desc: 'Produce shop drawings alongside physical timber, metal, and textile samples.' },
//     //         { icon: Sparkles, step: '03 · Atelier Craft', desc: 'Hand-built frames, coil springing, pattern-matched upholstery, and custom lacquer.' },
//     //         { icon: Award, step: '04 · Installation', desc: 'White-glove UK & international delivery with on-site placement and sign-off.' }
//     //       ].map(item => {
//     //         const Icon = item.icon;
//     //         return (
//     //           <div key={item.step} className="bg-white border border-[#1C1B19]/10 p-6">
//     //             <Icon className="w-5 h-5 text-[#9A7B4F] mb-4" />
//     //             <h3 className="font-serif text-xl text-[#1C1B19] mb-2">{item.step}</h3>
//     //             <p className="text-xs text-[#635E56] leading-relaxed">{item.desc}</p>
//     //           </div>
//     //         );
//     //       })}
//     //     </div>
//     //   </section>
//     // </div>
//   );
// }

import React, { useState } from 'react';
import { Compass, Layers, Sparkles, Award } from 'lucide-react';
import { DISCIPLINES, IMAGES } from '../data/showroomData';

export default function WorkshopPage() {
  const [activeDiscipline, setActiveDiscipline] = useState('carpentry');

  return (
    <div>
      <section className="py-12 lg:py-20 bg-[#1C1B19] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">
              Moonlight Spaces Atelier
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight">
              Six Craft Disciplines Under One Roof
            </h1>
            <p className="text-sm text-[#F7F5F0]/75 mt-4 leading-relaxed">
              Carpenters, upholsterers, pattern cutters, spring-makers, metalworkers, and finishers work side by side—giving specifiers complete control over quality, programme, and finish.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Side: Accordion Stages + Brief */}
            <div className="lg:col-span-5 bg-[#F7F5F0] text-[#1C1B19] border border-white/10">
              {DISCIPLINES.map((d) => {
                const active = d.id === activeDiscipline;
                return (
                  <div key={d.id} className="border-b border-[#1C1B19]/12 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setActiveDiscipline(active ? null : d.id)}
                      aria-expanded={active}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between transition-colors ${
                        active ? 'bg-[#1C1B19] text-[#F7F5F0]' : 'hover:bg-[#EFECE4] text-[#1C1B19]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-[11px] tracking-[0.18em] ${
                            active ? 'text-[#9A7B4F]' : 'text-[#635E56]'
                          }`}
                        >
                          {d.number}
                        </span>
                        <span className="font-serif text-xl">{d.title}</span>
                      </span>
                      <span className="text-xs opacity-70">{active ? '—' : '+'}</span>
                    </button>

                    {active && (
                      <div className="px-5 py-4 bg-white border-t border-[#1C1B19]/10">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] mb-1.5">
                          {d.lead}
                        </p>
                        <p className="text-sm text-[#635E56] leading-relaxed">
                          {d.body}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Side: Workshop Image Only */}
            <div className="lg:col-span-7 lg:sticky lg:top-28">
              <div className="aspect-[16/9] overflow-hidden bg-black/30">
                <img
                  src={IMAGES.workshop}
                  alt="Master craftsman hand-upholstering a timber frame in the Moonlight Spaces workshop"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">
            How We Work
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1B19]">
            From Sketch to Installation
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Compass,
              step: '01 · Consultation',
              desc: 'Review architectural drawings, site tolerances, and desired comfort profile.'
            },
            {
              icon: Layers,
              step: '02 · CAD & Sampling',
              desc: 'Produce shop drawings alongside physical timber, metal, and textile samples.'
            },
            {
              icon: Sparkles,
              step: '03 · Atelier Craft',
              desc: 'Hand-built frames, coil springing, pattern-matched upholstery, and custom lacquer.'
            },
            {
              icon: Award,
              step: '04 · Installation',
              desc: 'White-glove PAN-India Delivery with on-site placement and sign-off.'
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="bg-white border border-[#1C1B19]/10 p-6">
                <Icon className="w-5 h-5 text-[#9A7B4F] mb-4" />
                <h3 className="font-serif text-xl text-[#1C1B19] mb-2">{item.step}</h3>
                <p className="text-xs text-[#635E56] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

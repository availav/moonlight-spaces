// import React, { useState } from 'react';
// import { MapPin, Mail, Phone, Clock, Check } from 'lucide-react';

// export default function ContactPage({ onShowToast }) {
//   const [submitted, setSubmitted] = useState(false);

//   return (
//     <section className="py-12 lg:py-16 max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
//       <div className="lg:col-span-5">
//         <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">Studio &amp; Trade Enquiries</p>
//         <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B19] mb-5">Discuss Your Commission</h1>
//         <p className="text-sm text-[#635E56] leading-relaxed mb-8">
//           Whether specifying from our In-Stock collection or commissioning bespoke upholstery and cabinetry, Moonlight Spaces works directly with interior designers, architects, and private clients.
//         </p>

//         <dl className="space-y-5 text-sm border-t border-[#1C1B19]/12 pt-6">
//           <div className="flex items-start gap-3">
//             <MapPin className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
//             <div>
//               <dt className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]">Main Branch</dt>
//               <dd className="text-[#1C1B19] mt-0.5">Khasra No.-631, Near BSF Camp, Village Chauganpur, Knowledge Park V, Greater Noida, UP-201306</dd>
//             </div>
//           </div>
//           <div className="flex items-start gap-3">
//             <Mail className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
//             <div>
//               <dt className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]"> Email</dt>
//               <dd className="text-[#1C1B19] mt-0.5">moonlightspaces0807@gmail.com</dd>
//             </div>
//           </div>
//           <div className="flex items-start gap-3">
//             <Phone className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
//             <div>
//               <dt className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]">Telephone</dt>
//               <dd className="text-[#1C1B19] mt-0.5">+91 9560321600</dd>
//             </div>
//           </div>
//           <div className="flex items-start gap-3">
//             <Clock className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
//             <div>
//               <dt className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]">Appointments</dt>
//               <dd className="text-[#635E56] mt-0.5">By Appointment · Mon–Sat 9:00am – 6:00pm</dd>
//             </div>
//           </div>
//         </dl>
//       </div>

//       <div className="lg:col-span-7 bg-white border border-[#1C1B19]/12 p-6 sm:p-10">
//         <form
//           onSubmit={e => {
//             e.preventDefault();
//             setSubmitted(true);
//             e.target.reset();
//             onShowToast('Enquiry received by Moonlight Spaces.');
//           }}
//           className="space-y-5"
//         >
//           <div className="grid sm:grid-cols-2 gap-5">
//             <div>
//               <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">Full Name *</label>
//               <input type="text" required placeholder="Jane Doe" className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]" />
//             </div>
//             <div>
//               <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">Email Address *</label>
//               <input type="email" required placeholder="studio@example.com" className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]" />
//             </div>
//           </div>
//           <div className="grid sm:grid-cols-2 gap-5">
//             <div>
//               <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">Studio / Company</label>
//               <input type="text" placeholder="Interior Architecture Practice" className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]" />
//             </div>
//             <div>
//               <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">Enquiry Type</label>
//               <select className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm bg-white focus:outline-none focus:border-[#1C1B19]">
//                 <option>Bespoke Commission</option>
//                 <option>In-Stock Availability</option>
//                 <option>Trade Account Application</option>
//                 <option>Finish Sample Request</option>
//               </select>
//             </div>
//           </div>
//           <div>
//             <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">Project Brief *</label>
//             <textarea rows={4} required placeholder="Share dimensions, target delivery window, or pieces of interest..." className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]" />
//           </div>
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//             <button type="submit" className="px-7 py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors">
//               Submit Enquiry
//             </button>
//             {submitted && (
//               <span className="inline-flex items-center gap-1.5 text-xs text-[#2F4237] font-medium">
//                 <Check className="w-4 h-4" /> Enquiry logged for our studio team.
//               </span>
//             )}
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// }

import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Check } from 'lucide-react';

export default function ContactPage({ onShowToast }) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    setSubmitted(false);

    const formData = new FormData(e.target);
  // https://formsubmit.co/ajax/moonlightspaces0807@gmail.com
    try {
      const res = await fetch('https://formsubmit.co/ajax/vishaldubey8130@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      });

      const data = await res.json();

      if (res.ok && data.success !== 'false') {
        setSubmitted(true);
        e.target.reset();
        onShowToast?.('Enquiry sent to Moonlight Spaces.');
      } else {
        setError('Could not send enquiry. Please try again or email us directly.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="py-12 lg:py-16 max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-5">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">
          Studio &amp; Trade Enquiries
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B19] mb-5">
          Let's Create Something Exceptional Together.
        </h1>
        <p className="text-sm text-[#635E56] leading-relaxed mb-8">
          Whether you are planning a residential interior, commercial space, bespoke furniture, or a complete turnkey project, Moonlight Spaces brings design, craftsmanship, and precision together to transform your vision into reality.
        </p>

        <dl className="space-y-5 text-sm border-t border-[#1C1B19]/12 pt-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]">Main Branch</dt>
              <dd className="text-[#1C1B19] mt-0.5">
                Khasra No.-631, Near BSF Camp, Village Chauganpur, Knowledge Park V, Greater Noida, UP-201306
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]">Email</dt>
              <dd className="text-[#1C1B19] mt-0.5">moonlightspaces0807@gmail.com</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]">Telephone</dt>
              <dd className="text-[#1C1B19] mt-0.5">+91 9560321600</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]">Appointments</dt>
              <dd className="text-[#635E56] mt-0.5">By Appointment · Mon–Sat 9:00am – 6:00pm</dd>
            </div>
          </div>
        </dl>
      </div>

      <div className="lg:col-span-7 bg-white border border-[#1C1B19]/12 p-6 sm:p-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email subject & table formatting */}
          <input type="hidden" name="_subject" value="New Enquiry — Moonlight Spaces Website" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                name="Full Name"
                required
                placeholder="Jane Doe"
                className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="studio@example.com"
                className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">
                Studio / Company
              </label>
              <input
                type="text"
                name="Studio / Company"
                placeholder="Interior Architecture Practice"
                className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">
                Enquiry Type
              </label>
              <select
                name="Enquiry Type"
                className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm bg-white focus:outline-none focus:border-[#1C1B19]"
              >
                <option> Interior Design & Execution</option>
                <option>Modular Kitchen</option>
                <option> Wardrobes & Storage</option>
                <option>Custom Furniture</option>
                <option> Office & Commercial Interiors</option>
                <option>Residential Interiors</option>
                <option>Furniture Manufacturing</option>
                <option>Other Enquiries</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">
              Project Brief *
            </label>
            <textarea
              name="Project Brief"
              rows={4}
              required
              placeholder="Tell us about your project, including dimensions, design preferences, material requirements, budget, and expected timeline. Our team will get in touch to discuss your requirements.
"
              className="w-full px-3.5 py-2.5 border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="submit"
              disabled={sending}
              className="px-7 py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors disabled:opacity-60"
            >
              {sending ? 'Sending...' : 'Submit Enquiry'}
            </button>

            {submitted && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#2F4237] font-medium">
                <Check className="w-4 h-4" /> Enquiry sent to our studio team.
              </span>
            )}

            {error && <span className="text-xs text-red-700">{error}</span>}
          </div>
        </form>
      </div>
    </section>
  );
}
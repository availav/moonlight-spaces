import React, { useState, useEffect } from 'react';

export function QuickSpecModal({ product, tradeLoggedIn, onClose, onEnquire }) {
  const [finish, setFinish] = useState('');

  useEffect(() => {
    if (product) setFinish(product.finishes[0]);
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[#F7F5F0] max-w-2xl w-full border border-[#1C1B19]/15 overflow-hidden grid md:grid-cols-2">
        <div className="aspect-[4/3] md:aspect-auto bg-[#EFECE4]">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">{product.category}</span>
              <button
                type="button"
                onClick={onClose}
                className="text-xs uppercase tracking-[0.16em] text-[#635E56] hover:text-[#1C1B19]"
              >
                Close ✕
              </button>
            </div>
            <h3 className="font-serif text-3xl text-[#1C1B19] mt-1 mb-2">{product.name}</h3>
            <p className="text-xs text-[#635E56] leading-relaxed mb-4">{product.description}</p>
            <dl className="space-y-2 text-xs border-y border-[#1C1B19]/10 py-3 mb-4">
              <div className="flex justify-between gap-2">
                <dt className="text-[#635E56]">Dimensions</dt>
                <dd className="text-[#1C1B19] font-medium">{product.dimensions}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#635E56]">Lead Time</dt>
                <dd className="text-[#1C1B19] font-medium">{product.leadTime}</dd>
              </div>
              {/* <div className="flex justify-between gap-2">
                <dt className="text-[#635E56]">Trade Price</dt>
                <dd className="text-[#9A7B4F] font-medium">
                  {tradeLoggedIn ? product.tradePrice : 'Trade Account Required'}
                </dd>
              </div> */}
            </dl>
            {/* <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">
              Preferred Finish
            </label> */}
            {/* <select
              value={finish}
              onChange={e => setFinish(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-[#1C1B19]/20 text-xs focus:outline-none"
            >
              {product.finishes.map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select> */}
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquire(`Piece Enquiry: ${product.name} (${finish})`);
            }}
            className="w-full py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors"
          >
            Enquire About This Piece
          </button>
        </div>
      </div>
    </div>
  );
}

export function TradeModal({ isOpen, onClose, onUnlock }) {
  const [email, setEmail] = useState('specifier@moonlightspaces.com');
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[#F7F5F0] max-w-md w-full border border-[#1C1B19]/15 p-7 sm:p-9">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A7B4F]">Trade Portal</p>
          <button
            type="button"
            onClick={onClose}
            className="text-xs uppercase tracking-[0.16em] text-[#635E56] hover:text-[#1C1B19]"
          >
            Close ✕
          </button>
        </div>
        <h3 className="font-serif text-3xl text-[#1C1B19] mb-2">Access Trade Pricing</h3>
        <p className="text-xs text-[#635E56] leading-relaxed mb-6">
          Sign in with your registered studio email to reveal indicative trade pricing across all bespoke and in-stock pieces.
        </p>
        <form
          onSubmit={e => {
            e.preventDefault();
            onUnlock(email);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1.5">Studio Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors"
          >
            Unlock Trade Pricing
          </button>
        </form>
      </div>
    </div>
  );
}

// export function EnquiryModal({ isOpen, subject, onClose, onSubmit }) {
//   const [refSubject, setRefSubject] = useState(subject || '');
//   useEffect(() => {
//     setRefSubject(subject || '');
//   }, [subject]);

//   if (!isOpen) return null;

//   return (
//     <div
//       className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
//       onClick={e => e.target === e.currentTarget && onClose()}
//     >
//       <div className="bg-[#F7F5F0] max-w-lg w-full border border-[#1C1B19]/15 p-7 sm:p-9">
//         <div className="flex items-center justify-between mb-4">
//           <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A7B4F]">Moonlight Spaces Studio</p>
//           <button
//             type="button"
//             onClick={onClose}
//             className="text-xs uppercase tracking-[0.16em] text-[#635E56] hover:text-[#1C1B19]"
//           >
//             Close ✕
//           </button>
//         </div>
//         <h3 className="font-serif text-3xl text-[#1C1B19] mb-5">Request Specification or Quote</h3>
//         <form
//           onSubmit={e => {
//             e.preventDefault();
//             onSubmit();
//           }}
//           className="space-y-4"
//         >
//           <div>
//             <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1">Reference</label>
//             <input
//               type="text"
//               value={refSubject}
//               onChange={e => setRefSubject(e.target.value)}
//               className="w-full px-3.5 py-2 bg-[#EFECE4] border border-[#1C1B19]/15 text-xs text-[#1C1B19]"
//             />
//           </div>
//           <div className="grid sm:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1">Your Name *</label>
//               <input type="text" required className="w-full px-3.5 py-2 bg-white border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]" />
//             </div>
//             <div>
//               <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1">Email *</label>
//               <input type="email" required className="w-full px-3.5 py-2 bg-white border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]" />
//             </div>
//           </div>
//           <div>
//             <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1">Notes &amp; Schedule</label>
//             <textarea rows={3} placeholder="Quantity, COM fabric, or target delivery date..." className="w-full px-3.5 py-2 bg-white border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]" />
//           </div>
//           <button
//             type="submit"
//             className="w-full py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors"
//           >
//             Send Studio Enquiry
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

export function EnquiryModal({ isOpen, subject, onClose, onSubmit }) {
  const [refSubject, setRefSubject] = useState(subject || '');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setRefSubject(subject || '');
    setError('');
  }, [subject, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');

    const payload = Object.fromEntries(new FormData(e.target).entries());

    try {
      const res = await fetch('https://formsubmit.co/ajax/moonlightspaces0807@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok && String(data.success) === 'true') {
        e.target.reset();
        onSubmit?.();
      } else {
        setError(data.message || 'Could not send enquiry. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[#F7F5F0] max-w-lg w-full border border-[#1C1B19]/15 p-7 sm:p-9">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A7B4F]">Moonlight Spaces Studio</p>
          <button
            type="button"
            onClick={onClose}
            className="text-xs uppercase tracking-[0.16em] text-[#635E56] hover:text-[#1C1B19]"
          >
            Close ✕
          </button>
        </div>
        <h3 className="font-serif text-3xl text-[#1C1B19] mb-5">Request Specification or Quote</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="_subject" value={`Studio Enquiry: ${refSubject || 'General'}`} />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />

          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1">Reference</label>
            <input
              type="text"
              name="Reference"
              value={refSubject}
              onChange={e => setRefSubject(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#EFECE4] border border-[#1C1B19]/15 text-xs text-[#1C1B19]"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1">Your Name *</label>
              <input
                type="text"
                name="Full Name"
                required
                className="w-full px-3.5 py-2 bg-white border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-3.5 py-2 bg-white border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#635E56] mb-1">Notes &amp; Schedule</label>
            <textarea
              name="Notes & Schedule"
              rows={3}
              placeholder="Quantity, COM fabric, or target delivery date..."
              className="w-full px-3.5 py-2 bg-white border border-[#1C1B19]/20 text-sm focus:outline-none focus:border-[#1C1B19]"
            />
          </div>

          {error && <p className="text-xs text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors disabled:opacity-60"
          >
            {sending ? 'Sending...' : 'Send Studio Enquiry'}
          </button>
        </form>
      </div>
    </div>
  );
}

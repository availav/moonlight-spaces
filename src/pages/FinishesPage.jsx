import React, { useState } from 'react';
import { MATERIALS } from '../data/showroomData';

export default function FinishesPage({ onOpenEnquiry }) {
  const [activeMaterial, setActiveMaterial] = useState('timber');
  const current = MATERIALS[activeMaterial];

  return (
    <section className="py-12 lg:py-16 max-w-7xl mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#1C1B19]/12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">Materiality</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B19]">Finishes &amp; Surfaces</h1>
        </div>
        <div className="flex flex-wrap gap-6">
          {[
            { id: 'timber', label: 'Timber & Veneers' },
            { id: 'metal', label: 'Metalwork' },
            { id: 'stone', label: 'Stone & Marble' },
            { id: 'textiles', label: 'Upholstery' }
          ].map(tab => {
            const active = activeMaterial === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveMaterial(tab.id)}
                className={`pb-2 text-xs uppercase tracking-[0.16em] border-b-2 transition-colors ${
                  active
                    ? 'border-[#1C1B19] text-[#1C1B19] font-medium'
                    : 'border-transparent text-[#635E56] hover:text-[#1C1B19]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">{current.title}</h2>
        <p className="text-sm text-[#635E56] mt-1">{current.subtitle}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {current.swatches.map(s => (
          <div key={s.code} className="bg-white border border-[#1C1B19]/10 p-4 flex flex-col justify-between gap-3">
            <div className="h-24 w-full border border-[#1C1B19]/10" style={{ backgroundColor: s.color }} />
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#9A7B4F]">{s.code}</p>
              <p className="text-sm font-medium text-[#1C1B19] mt-0.5">{s.name}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenEnquiry(`Finish Sample Request: ${s.name} (${s.code})`)}
              className="text-[11px] uppercase tracking-[0.16em] text-left text-[#635E56] hover:text-[#1C1B19] transition-colors"
            >
              Request Sample →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

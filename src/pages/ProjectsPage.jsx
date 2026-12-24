import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../data/showroomData';

export default function ProjectsPage({ onOpenEnquiry }) {
  const [projectFilter, setProjectFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(pr => projectFilter === 'All' || pr.type === projectFilter);
  }, [projectFilter]);

  return (
    <section className="py-12 lg:py-16 max-w-7xl mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#1C1B19]/12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">Portfolio</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B19]">Selected Commissions</h1>
        </div>
        <div className="inline-flex border border-[#1C1B19]/20 bg-white p-1 self-start">
          {['All', 'Residential', 'Hospitality'].map(filter => (
            <button
              key={filter}
              type="button"
              onClick={() => setProjectFilter(filter)}
              className={`px-4 py-1.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                projectFilter === filter ? 'bg-[#1C1B19] text-[#F7F5F0]' : 'text-[#1C1B19]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-14">
        {filteredProjects.map((pr, idx) => (
          <article
            key={pr.id}
            className={`group bg-white border border-[#1C1B19]/10 overflow-hidden flex flex-col ${
              idx === 0 && projectFilter === 'All' ? 'md:col-span-2' : ''
            }`}
          >
            <div
              className={`relative overflow-hidden bg-[#EFECE4] ${
                idx === 0 && projectFilter === 'All' ? 'aspect-[16/9]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={pr.image}
                alt={pr.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 bg-[#1C1B19]/85 text-[#F7F5F0] text-[10px] uppercase tracking-[0.18em] px-2.5 py-1">
                {pr.type}
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7B4F] mb-1">{pr.location}</p>
                <h2 className="font-serif text-2xl md:text-3xl text-[#1C1B19] mb-2">{pr.title}</h2>
                <p className="text-xs text-[#635E56] leading-relaxed mb-4">{pr.summary}</p>
              </div>
              <div className="pt-3 border-t border-[#1C1B19]/10 flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#635E56]">{pr.scope}</span>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(`Commission enquiry inspired by ${pr.title}`)}
                  className="shrink-0 text-xs uppercase tracking-[0.16em] text-[#1C1B19] hover:text-[#9A7B4F]"
                >
                  Enquire
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="border-t border-[#1C1B19]/12 pt-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#635E56] mb-4">TRUSTED ACROSS INDIA’s FINEST INTERIORS</p>
        <div className="font-serif flex flex-wrap gap-x-6 gap-y-2 text-xl sm:text-2xl text-[#1C1B19]/85">
          <span>Luxury Villas Gurgaon</span>
          <span className="text-[#9A7B4F]">·</span>
          <span>Heritage Homes Delhi</span>
          <span className="text-[#9A7B4F]">·</span>
          <span>Boutique Hotels Jaipur</span>
          <span className="text-[#9A7B4F]">·</span>
          <span>Penthouse Suites Mumbai</span>
          <span className="text-[#9A7B4F]">·</span>
          <span>Private Estates Noida</span>
          <span className="text-[#9A7B4F]">·</span>
          <span>Designer Studios Bengaluru</span>
          {/* <span className="text-[#9A7B4F]">·</span>
          <span></span> */}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { IMAGES } from '../data/showroomData';

export default function HomePage() {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-14 lg:py-14">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-8 lg:mb-10">
          <div className="lg:col-span-8">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A7B4F] mb-3">
              Moonlight Spaces · Where Imagination Comes to Light
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.85rem] leading-[1.06] font-normal text-[#1C1B19]">
              Bespoke Luxury Upholstery &amp; Architectural Cabinetry
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-5">
            <p className="text-sm text-[#635E56] leading-relaxed">
              Over 20 years of handcrafted furniture manufacturing for discerning interior architects, boutique hospitality houses, and private residences.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/collection"
                className="px-6 py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 border border-[#1C1B19]/30 text-xs uppercase tracking-[0.18em] hover:border-[#1C1B19] transition-colors"
              >
                Commission Bespoke
              </Link>
            </div>
          </div>
        </div>

        <div className="relative aspect-[16/9] max-h-[600px] w-full overflow-hidden bg-[#EFECE4]">
          <img
            src={IMAGES.hero}
            alt="Moonlight Spaces bespoke curved bouclé sofa and walnut cabinetry"
            className="w-full h-full object-cover"
          />

          
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-[#F7F5F0]/95 backdrop-blur-sm px-4 py-3 border border-[#1C1B19]/10">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">Featured Commission</p>
            <p className="font-serif text-lg text-[#1C1B19]">Kensington Townhouse · Private Residence</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 mt-8 border-t border-[#1C1B19]/12">
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">20+ Years</p>
            <p className="text-xs text-[#635E56] mt-0.5">Bespoke manufacturing heritage</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">80%+ Custom</p>
            <p className="text-xs text-[#635E56] mt-0.5">Tailored to client specification</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">6 Disciplines</p>
            <p className="text-xs text-[#635E56] mt-0.5">Handcrafted under one roof</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">In-Stock Range</p>
            <p className="text-xs text-[#635E56] mt-0.5">Ready for immediate dispatch</p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#EFECE4]/65 border-y border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">The Showroom</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1B19]">Signature Categories</h2>
            </div>
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#1C1B19] hover:text-[#9A7B4F] transition-colors"
            >
              <span>View Full Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Seating & Chairs', cat: 'Chairs', img: IMAGES.chair, count: '4 Designs · In Stock Available' },
              { title: 'Tailored Sofas', cat: 'Sofas', img: IMAGES.sofa, count: '3 Designs · Custom Proportions' },
              { title: 'Inlaid Cabinetry', cat: 'Cabinetry', img: IMAGES.cabinet, count: '3 Designs · Specialty Veneers' }
            ].map(card => (
              <Link
                key={card.cat}
                to={`/collection?category=${encodeURIComponent(card.cat)}`}
                className="group text-left bg-white border border-[#1C1B19]/10 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFECE4]">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] mb-1">{card.count}</p>
                    <h3 className="font-serif text-2xl text-[#1C1B19]">{card.title}</h3>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#635E56] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-[#1C1B19] text-[#F7F5F0] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-3">Our Atelier</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal mb-4">Six Craft Disciplines Under One Roof</h2>
              <p className="text-sm text-[#F7F5F0]/75 leading-relaxed">
                Carpenters, upholsterers, pattern cutters, spring-makers, metalworkers, and finishers collaborate side by side to realise bespoke commissions.
              </p>
            </div>
            <div className="aspect-[16/9] overflow-hidden">
              <img src={IMAGES.workshop} alt="Moonlight Spaces Workshop" className="w-full h-full object-cover" />
            </div>
            <Link
              to="/workshop"
              className="self-start px-6 py-3 border border-white/30 text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] hover:border-[#9A7B4F] transition-colors inline-flex items-center gap-2"
            >
              <span>Explore The Workshop</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-white border border-[#1C1B19]/10 p-8 sm:p-10 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">Portfolio</p>
                <h3 className="font-serif text-3xl font-normal text-[#1C1B19] mb-3">Selected Commissions</h3>
                <p className="text-sm text-[#635E56] leading-relaxed mb-6">
                  Explore residential townhouses, boutique hotels, and private members’ clubs furnished by Moonlight Spaces.
                </p>
              </div>
              <Link
                to="/projects"
                className="self-start text-xs uppercase tracking-[0.18em] text-[#1C1B19] border-b border-[#1C1B19] pb-1 hover:text-[#9A7B4F] hover:border-[#9A7B4F] transition-colors inline-flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-[#EFECE4] border border-[#1C1B19]/10 p-8 sm:p-10 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">Materiality</p>
                <h3 className="font-serif text-3xl font-normal text-[#1C1B19] mb-3">Finishes &amp; Surfaces Library</h3>
                <p className="text-sm text-[#635E56] leading-relaxed mb-6">
                  Browse book-matched veneers, patinated metalwork, honed natural stones, and European upholstery textiles—and request physical samples.
                </p>
              </div>
              <Link
                to="/finishes"
                className="self-start text-xs uppercase tracking-[0.18em] text-[#1C1B19] border-b border-[#1C1B19] pb-1 hover:text-[#9A7B4F] hover:border-[#9A7B4F] transition-colors inline-flex items-center gap-2"
              >
                <span>Browse Finishes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

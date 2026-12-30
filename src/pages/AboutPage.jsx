import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { IMAGES } from '../data/showroomData';

// const LEADERSHIP = [
//   {
//     id: 'director-1',
//     initials: 'D1',
//     name: 'Director Name',
//     role: 'Co-Founder & Director — Business & Strategy',
//     bio: 'Add a short 2–3 line bio highlighting leadership experience, market insight, and client relationships at Moonlight Spaces.'
//   },
//   {
//     id: 'director-2',
//     initials: 'D2',
//     name: 'Director Name',
//     role: 'Co-Founder & Director — Design & Materials',
//     bio: 'Add a short 2–3 line bio highlighting product innovation, material curation, and bespoke detailing across interiors.'
//   },
//   {
//     id: 'director-3',
//     initials: 'D3',
//     name: 'Director Name',
//     role: 'Co-Founder & Director — Manufacturing & Operations',
//     bio: 'Add a short 2–3 line bio highlighting workshop infrastructure, quality standards, and craft team leadership.'
//   },
//   {
//     id: 'director-4',
//     initials: 'D4',
//     name: 'Director Name',
//     role: 'Co-Founder & Director — Finance & Logistics',
//     bio: 'Add a short 2–3 line bio highlighting procurement, sourcing, and timely delivery across residential and hospitality commissions.'
//   }
// ];

const FOUNDER = {
  initials: 'MS',
  name: 'Aniket Gupta',
  role: 'Co-Founder',
  bio1: 'Aniket Kumar brings over 7 years of hands-on experience in furniture manufacturing and interior design, combining practical production knowledge with a refined understanding of functional, timeless spaces.',
  bio2: 'As the Co-Founder & Director of Moonlight Spaces, he combines creative vision with technical expertise to deliver thoughtfully designed and expertly crafted interior and furniture solutions.',
  bio3: 'Proficient in technical planning and AutoCAD detailing, he guides every project from the initial concept and space planning through material selection and final execution, ensuring every piece is built with precision, durability, and lasting comfort.',

  highlights: [
    { label: 'Focus', value: 'Interior Design, Furniture Engineering & Manufacturing' },
    { label: 'Location', value: 'Greater Noida, Uttar Pradesh, India' }
  ]
};
export default function AboutPage() {
  return (
    <div>
      {/* 1. Split Editorial Intro (Hero) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A7B4F] mb-3">
              About Moonlight Spaces
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-normal text-[#1C1B19] mb-6">
              Timeless Design. Lasting Comfort
            </h1>
            <p className="text-sm text-[#635E56] leading-relaxed mb-4">
              At Moonlight Spaces, we believe great design isn’t just about aesthetics—it’s about creating spaces that feel like home. Based in Greater Noida, we design and build furniture that feels genuinely made for you, balancing traditional craftsmanship with modern precision to deliver pieces that are both beautiful and built to last.
            </p>
            <p className="text-sm text-[#635E56] leading-relaxed mb-8">
              From home furniture, modular kitchens, wardrobes, and wall panelling to bespoke pieces and UPVC windows & doors, we sit down with you, listen to your vision, and bring it to life with careful craftsmanship.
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
                Book a Visit
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE4] border border-[#1C1B19]/10">
              <img
                src={IMAGES.hero}
                alt="Moonlight Spaces bespoke living room interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Heritage & Manufacturing Story (Dark Band matching Workshop UI) */}
      <section className="py-16 lg:py-24 bg-[#1C1B19] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="aspect-[16/10] overflow-hidden bg-black/30 border border-white/10">
                <img
                  src={IMAGES.workshop}
                  alt="Moonlight Spaces manufacturing workshop"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-3">
                CRAFTSMANSHIP & MATERIALS
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight mb-5">
                True Luxury Lies in the Details
              </h2>
              <p className="text-sm text-[#F7F5F0]/75 leading-relaxed mb-4">
                We blend minimalist thinking, modern technology, and eco-friendly practices with skilled craftsmanship. Every material and finish is thoughtfully selected to balance beauty, durability, and everyday function.
              </p>
              <p className="text-sm text-[#F7F5F0]/75 leading-relaxed mb-8">
                Whether it’s a serene bedroom, a smart modular kitchen, or a custom dining space, our focus stays constant: attention to every detail, lasting quality, and personalisation tailored to how you live.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-white/15">
                <div>
                  <p className="font-serif text-3xl text-[#F7F5F0]">End-to-End</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A7B4F] mt-1">Design to Install</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#F7F5F0]">6 Crafts</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A7B4F] mt-1">Under One Roof</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-serif text-3xl text-[#F7F5F0]">Bespoke</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A7B4F] mt-1">Made to Spec</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Experience Centre / Studio Presence */}
      <section className="py-14 bg-[#EFECE4]/70 border-b border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">
              Experience Our Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1B19] mb-3">
              Visit Our Greater Noida Atelier
            </h2>
            <p className="text-sm text-[#635E56] leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#9A7B4F] shrink-0 mt-0.5" />
              <span>
                Khasra No.-631, Near BSF Camp, Village Chauganpur, Knowledge Park V, Greater Noida, UP-201306
              </span>
            </p>
          </div>
          <Link
            to="/workshop"
            className="self-start lg:self-center shrink-0 px-6 py-3 border border-[#1C1B19] text-xs uppercase tracking-[0.18em] text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#F7F5F0] transition-colors inline-flex items-center gap-2"
          >
            <span>Inside the Workshop</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 4. Meet the Directors / Leadership */}
      {/* <section className="py-16 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">
            Leadership
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1B19] mb-4">
            Meet the Directors
          </h2>
          <p className="text-sm text-[#635E56] leading-relaxed">
            Guided by a shared commitment to design research, material innovation, and reliable execution, our leadership team steers Moonlight Spaces across every commission.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERSHIP.map((person) => (
            <article
              key={person.id}
              className="bg-white border border-[#1C1B19]/10 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                {/* Neutral monogram slot — replace with real <img> portrait when ready */}
                {/* <div className="aspect-[4/3] bg-[#EFECE4] border border-[#1C1B19]/10 flex items-center justify-center mb-5">
                  <span className="font-serif text-4xl tracking-[0.12em] text-[#9A7B4F]/80">
                    {person.initials}
                  </span>
                </div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#9A7B4F] mb-1">
                  {person.role}
                </p>
                <h3 className="font-serif text-2xl text-[#1C1B19] mb-2.5">
                  {person.name}
                </h3>
                <p className="text-xs text-[#635E56] leading-relaxed">
                  {person.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
    //   </section> */} 

    {/* 4. Meet the Founder */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">
            Leadership
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1B19]">
            Meet the Co-Founder
          </h2>
        </div>

        <article className="bg-white border border-[#1C1B19]/10 p-6 sm:p-10 lg:p-12 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: Medium Portrait Slot */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="aspect-[4/5] max-w-xs mx-auto md:max-w-none bg-[#EFECE4] border border-[#1C1B19]/10 overflow-hidden flex items-center justify-center">
              
              {/* <span className="font-serif text-5xl tracking-[0.14em] text-[#9A7B4F]/80">
                {FOUNDER.initials}
              </span> */}
              <img src={IMAGES.Founder} alt={FOUNDER.name} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Right Side: Founder Brief */}
          <div className="md:col-span-7 lg:col-span-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">
              {FOUNDER.role}
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#1C1B19] mb-5">
              {FOUNDER.name}
            </h3>
            <p className="text-sm text-[#635E56] leading-relaxed mb-4 max-w-2xl">
              {FOUNDER.bio1}
            </p>
            <p className="text-sm text-[#635E56] leading-relaxed mb-8 max-w-2xl">
              {FOUNDER.bio2}
            </p>
             <p className="text-sm text-[#635E56] leading-relaxed mb-8 max-w-2xl">
              {FOUNDER.bio3}
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#1C1B19]/12 max-w-md">
              {FOUNDER.highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-[#1C1B19] mt-1">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* 5. Closing CTA Strip */}
      <section className="py-14 bg-[#EFECE4]/60 border-t border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">
              Ready to discuss a residential or hospitality commission?
            </h2>
            <p className="text-xs text-[#635E56] mt-1">
              Share your project brief or request physical finish samples from our team.
            </p>
          </div>
          <Link
            to="/contact"
            className="self-start sm:self-center shrink-0 px-6 py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors inline-flex items-center gap-2"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/showroomData';

export default function CollectionPage({ tradeLoggedIn, onOpenTrade, onOpenSpec }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');

  const rawCategory = searchParams.get('category');
  const selectedCategory =
    rawCategory && CATEGORIES.includes(rawCategory) ? rawCategory : 'All';

  const handleCategoryChange = (cat) => {
    setSearchQuery('');
    if (cat === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };
  // const [searchParams, setSearchParams] = useSearchParams();
  // const initialCat = searchParams.get('category') || 'All';
  // const [selectedCategory, setSelectedCategory] = useState(
  //   CATEGORIES.includes(initialCat) ? initialCat : 'All'
  // );
  // const [searchQuery, setSearchQuery] = useState('');

  // // useEffect(() => {
  // //   const paramCat = searchParams.get('category');
  // //   if (paramCat && CATEGORIES.includes(paramCat)) {
  // //     setSelectedCategory(paramCat);
  // //   }
  // // }, [searchParams]);

  // const handleCategoryChange = (cat) => {
  //   setSelectedCategory(cat);
  //   if (cat === 'All') {
  //     setSearchParams({});
  //   } else {
  //     setSearchParams({ category: cat });
  //   }
  // };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter(p => {
      const catMatch =
        selectedCategory === 'All' ||
        (selectedCategory === 'In Stock' ? p.inStock : p.category === selectedCategory);
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section className="py-12 lg:py-16 max-w-7xl mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#1C1B19]/12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B4F] mb-2">Moonlight Spaces Catalog</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B19]">Collection &amp; In Stock</h1>
        </div>
        <div className="w-full md:w-80 relative">
          <Search className="w-4 h-4 text-[#635E56] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search piece, timber, or fabric..."
            aria-label="Search pieces or materials"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#1C1B19]/20 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1C1B19]"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
        {CATEGORIES.map(cat => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`shrink-0 px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors ${
                active
                  ? 'bg-[#1C1B19] text-[#F7F5F0] border-[#1C1B19]'
                  : 'bg-transparent text-[#1C1B19] border-[#1C1B19]/20 hover:border-[#1C1B19]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* <div className="flex items-center justify-between mb-6">
        <p className="text-xs uppercase tracking-[0.16em] text-[#635E56]">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
        </p>
        {!tradeLoggedIn && (
          <button
            type="button"
            onClick={onOpenTrade}
            className="text-xs uppercase tracking-[0.16em] text-[#9A7B4F] hover:text-[#1C1B19] transition-colors"
          >
            Unlock Trade Pricing →
          </button>
        )}
      </div> */}

      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center border border-[#1C1B19]/12 bg-white/70">
          <p className="font-serif text-2xl text-[#1C1B19] mb-2">No pieces match your filter</p>
          <p className="text-sm text-[#635E56] mb-5">Try clearing your search or selecting another category.</p>
          <button
            type="button"
            onClick={() => {
              handleCategoryChange('All');
              setSearchQuery('');
            }}
            className="px-5 py-2.5 text-xs uppercase tracking-[0.18em] bg-[#1C1B19] text-[#F7F5F0] hover:bg-[#9A7B4F] transition-colors"
          >
            View All Pieces
          </button>
        </div>
      ) : (
        <div key={selectedCategory} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(p => (
            <article
            // key={`${selectedCategory}-${p.id}`}
              key={p.id}
              className="group bg-white border border-[#1C1B19]/10 flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE4]">
                  <img
                    src={p.image}
                    alt={`${p.name} — ${p.category}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3 left-3 text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 ${
                      p.inStock ? 'bg-[#1C1B19]/90 text-[#F7F5F0]' : 'bg-[#F7F5F0]/95 text-[#1C1B19]'
                    }`}
                  >
                    {p.inStock ? 'In Stock' : 'Bespoke'}
                  </span>
                </div>
                <div className="p-5 pb-3">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#9A7B4F]">{p.category}</span>
                    <span className="text-[11px] text-[#635E56]">{p.leadTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl text-[#1C1B19] leading-snug mb-1.5">{p.name}</h2>
                  <p className="text-xs text-[#635E56] leading-relaxed">{p.materials}</p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[#1C1B19]/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  // onClick={() => (tradeLoggedIn ? onOpenSpec(p) : onOpenTrade())}
                  className="text-xs uppercase tracking-[0.14em] text-[#1C1B19] hover:text-[#9A7B4F] transition-colors font-medium text-left"
                >
                  {tradeLoggedIn ? p.tradePrice : 'View  Price'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSpec(p)}
                  className="text-xs uppercase tracking-[0.14em] px-3 py-1.5 border border-[#1C1B19]/25 hover:bg-[#1C1B19] hover:text-[#F7F5F0] transition-colors"
                >
                  Quick Spec
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

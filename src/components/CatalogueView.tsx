import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, Archive, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const CatalogueView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const categories = [
    { id: 'all', label: 'Toutes les créations' },
    { id: 'Tenue Cérémonie', label: 'Tenue Cérémonie' },
    { id: 'Boubou Homme', label: 'Boubous Homme' },
    { id: 'Tenue Femme', label: 'Tenues Femme' },
    { id: 'Accessoire', label: 'Maroquinerie & Accessoires' },
    { id: 'Chaussures', label: 'Chaussures & Babouches' }
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchCategory =
        selectedCategory === 'all' ||
        product.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        (selectedCategory === 'Boubou Homme' && product.category === 'Homme');

      const matchSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.subtitle && product.subtitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (product.variant && product.variant.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCategory && matchSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="w-full">
      {/* Header Banner */}
      <div className="mb-8">
        <div className="flex items-center gap-3 font-condensed text-[22px] tracking-[2px] uppercase text-[#3F2A1C] mb-2">
          <Archive className="w-6 h-6 text-[#B83C2A] animate-pulse" />
          <span>Toute la collection · Ma Boutique</span>
        </div>
        <div className="h-[2px] bg-gradient-to-r from-[#E1D6C6] via-[#B83C2A]/40 to-transparent" />
        <p className="text-sm text-[#9A8570] font-sans-dm mt-2">
          Chaque pièce est une célébration du patrimoine ivoirien et ouest-africain, coupée et brodée à la perfection.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#FEFAF4] border border-[#E1D6C6] rounded-2xl p-4 sm:p-5 mb-8 shadow-xs">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#9A8570] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un modèle, kente, bazin, cuir..."
              className="w-full bg-[#F4EFE6] border border-[#E1D6C6] rounded-full pl-10 pr-4 py-2 text-sm text-[#2A1E10] placeholder:text-[#9A8570] focus:outline-none focus:border-[#B83C2A]"
            />
          </div>

          {/* Sort selection */}
          <div className="flex items-center gap-2 self-end md:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-[#9A8570]" />
            <span className="text-xs font-condensed uppercase tracking-wider text-[#9A8570] font-semibold">
              Trier par :
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#F4EFE6] border border-[#E1D6C6] rounded-lg px-3 py-1.5 text-xs font-medium text-[#3F2A1C] focus:outline-none focus:border-[#B83C2A]"
            >
              <option value="featured">Pièces maîtresses</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="rating">Meilleurs avis (★)</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 mt-3 border-t border-[#E1D6C6]/60 pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`font-condensed text-xs uppercase tracking-wider font-semibold px-4 py-1.5 rounded-full whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#B83C2A] text-white shadow-xs'
                    : 'bg-[#F4EFE6] text-[#6B4A30] hover:bg-[#E8D8B8] hover:text-[#3F2A1C]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-[#FEFAF4] border border-[#E1D6C6] rounded-2xl p-12 text-center my-8">
          <p className="font-serif-cormorant text-2xl text-[#3F2A1C]">
            Aucune création ne correspond à votre recherche.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="mt-4 text-xs font-condensed uppercase tracking-wider font-bold text-[#B83C2A] underline cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
};

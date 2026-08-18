import React from 'react';
import { HeroSlider } from './HeroSlider';
import { ProductCard } from './ProductCard';
import { PRODUCTS, TESTIMONIALS } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, Gem, ArrowRight, Award, Scissors, Sparkles, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

export const HomeView: React.FC = () => {
  const { setCurrentPage } = useCart();
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="w-full">
      {/* Dynamic Hero Slider */}
      <HeroSlider />

      {/* ══ SECTION AVIS & TÉMOIGNAGES ══ */}
      <section className="mb-14">
        <div className="flex items-center gap-3 font-condensed text-[20px] sm:text-[22px] tracking-[2px] uppercase text-[#3F2A1C] mb-6">
          <Star className="w-6 h-6 text-[#B83C2A] fill-[#B83C2A] animate-pulse" />
          <span>Avis &amp; Témoignages des Clients</span>
          <div className="flex-1 h-[2px] bg-gradient-to-r from-[#E1D6C6] to-transparent ml-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#FEFAF4] rounded-[20px] p-6 border border-[#E1D6C6] shadow-[0_8px_20px_rgba(0,0,0,0.03)] hover:border-[#D95F47]/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex text-[#C8A95F] text-sm tracking-widest mb-3">
                  {'★'.repeat(t.stars)}
                  {'☆'.repeat(5 - t.stars)}
                </div>
                <p className="font-serif-cormorant text-[18px] sm:text-[19px] italic text-[#3F2A1C] leading-relaxed mb-4">
                  "{t.text}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#E1D6C6]/50">
                <span className="font-serif-cormorant font-semibold text-[#8A2A1C] text-sm block">
                  — {t.client}
                </span>
                <span className="text-[11px] font-condensed tracking-wider uppercase text-[#9A8570]">
                  {t.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ SECTION LES INCONTOURNABLES ══ */}
      <section className="mb-14">
        <div className="flex items-center gap-3 font-condensed text-[20px] sm:text-[22px] tracking-[2px] uppercase text-[#3F2A1C] mb-8">
          <Gem className="w-6 h-6 text-[#B83C2A] animate-pulse" />
          <span>Les incontournables · Édition d'Abidjan</span>
          <div className="flex-1 h-[2px] bg-gradient-to-r from-[#E1D6C6] to-transparent ml-2" />
        </div>

        {/* 3 Featured Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((prod, idx) => (
            <ProductCard key={prod.id} product={prod} index={idx} />
          ))}
        </div>

        {/* Explore Button */}
        <div className="text-center mt-10">
          <button
            onClick={() => {
              setCurrentPage('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-[#3F2A1C] hover:bg-[#B83C2A] text-white font-condensed text-sm tracking-[1.5px] uppercase font-bold py-3.5 px-8 rounded-full transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
          >
            <span>Découvrir tout le catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ══ SECTION ATELIER & SAVOIR-FAIRE ══ */}
      <section className="mb-12 bg-[#FEFAF4] border border-[#E1D6C6] rounded-[24px] p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2">
            <span className="text-[11px] font-condensed tracking-[2.5px] uppercase font-bold text-[#B83C2A]">
              L'Atelier de Treichville &amp; Cocody
            </span>
            <h2 className="font-serif-cormorant text-3xl sm:text-4xl font-medium text-[#3F2A1C] mt-1 mb-3">
              L'Excellence du Tissage &amp; de la Couture Ivoirienne
            </h2>
            <p className="font-serif-cormorant italic text-lg text-[#6B4A30] leading-relaxed">
              Depuis notre atelier au cœur d'Abidjan, nos maîtres tailleurs perpétuent la tradition du Kente tissé main, du Bazin brodé et des assemblages de Wax d'exception. Chaque habit raconte une histoire de dignité, de fête et d'héritage.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#F4EFE6] p-4 rounded-xl text-center border border-[#E1D6C6]">
              <Scissors className="w-6 h-6 text-[#B83C2A] mx-auto mb-1.5" />
              <div className="font-serif-cormorant text-2xl font-bold text-[#3F2A1C]">100%</div>
              <div className="text-[10px] uppercase font-condensed tracking-wider text-[#9A8570]">
                Cousu Main
              </div>
            </div>

            <div className="bg-[#F4EFE6] p-4 rounded-xl text-center border border-[#E1D6C6]">
              <Award className="w-6 h-6 text-[#B83C2A] mx-auto mb-1.5" />
              <div className="font-serif-cormorant text-2xl font-bold text-[#3F2A1C]">15 ans</div>
              <div className="text-[10px] uppercase font-condensed tracking-wider text-[#9A8570]">
                De Savoir-Faire
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

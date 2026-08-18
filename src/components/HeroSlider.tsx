import React, { useState, useEffect, useRef } from 'react';
import { SLIDES, PRODUCTS, formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HeroSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { openProduct, addToCart } = useCart();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const slidesCount = SLIDES.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slidesCount);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slidesCount) % slidesCount);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (isHovered) return;
    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, currentIndex]);

  const currentSlide = SLIDES[currentIndex];
  const relatedProduct = PRODUCTS.find((p) => p.id === currentSlide.id);

  return (
    <section
      id="slider-section"
      className="mb-14 rounded-[28px] overflow-hidden relative shadow-[0_8px_20px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.05)] border border-[#E1D6C6]/60 bg-[#2B2118]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative min-h-[460px] sm:min-h-[520px] flex items-end overflow-hidden">
        {/* Background Image with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="absolute inset-0 bg-cover bg-no-repeat"
            style={{
              backgroundImage: `url('${currentSlide.img}')`,
              backgroundPosition: currentSlide.bgPos || 'center 30%'
            }}
          />
        </AnimatePresence>

        {/* Ambient Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 z-10 pointer-events-none" />

        {/* Slide Content */}
        <div className="relative z-20 w-full p-6 sm:p-12 text-white">
          <motion.div
            key={`content-${currentSlide.id}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-2xl"
          >
            <span className="font-condensed text-[12px] tracking-[3px] uppercase bg-[#B83C2A] text-white px-3.5 py-1 rounded-full font-bold inline-block mb-3 shadow-sm">
              {currentSlide.category}
            </span>

            <h1 className="font-serif-cormorant text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08] text-white drop-shadow-md">
              {currentSlide.name}
            </h1>

            <p className="hidden sm:block text-white/80 text-sm mt-2 font-serif-cormorant italic text-lg max-w-lg">
              {currentSlide.tagline}
            </p>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-2xl sm:text-3xl font-serif-cormorant font-bold text-[#FBF7F1]">
                {formatPrice(currentSlide.price)} CFA
              </span>
              {currentSlide.oldPrice && (
                <span className="line-through text-sm sm:text-base text-white/60">
                  {formatPrice(currentSlide.oldPrice)}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 mt-6">
              <button
                id={`slide-cta-${currentSlide.id}`}
                onClick={() => {
                  if (relatedProduct) openProduct(relatedProduct);
                }}
                className="bg-[#B83C2A] hover:bg-[#D95F47] text-white font-condensed tracking-wider uppercase font-semibold text-sm px-6 py-3 rounded-full flex items-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>Découvrir la pièce</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {relatedProduct && (
                <button
                  onClick={() => addToCart(relatedProduct, 1)}
                  className="bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-condensed tracking-wider uppercase font-semibold text-sm px-5 py-3 rounded-full transition-all cursor-pointer"
                >
                  Ajouter au panier +
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Prev / Next Navigation Arrows */}
        <button
          id="prevSlideBtn"
          onClick={prevSlide}
          aria-label="Slide précédent"
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 hover:bg-[#B83C2A] backdrop-blur-md text-white border border-white/10 flex items-center justify-center transition-all z-30 cursor-pointer shadow-lg active:scale-90"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          id="nextSlideBtn"
          onClick={nextSlide}
          aria-label="Slide suivant"
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 hover:bg-[#B83C2A] backdrop-blur-md text-white border border-white/10 flex items-center justify-center transition-all z-30 cursor-pointer shadow-lg active:scale-90"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots Navigation */}
        <div id="sliderDots" className="absolute bottom-5 left-0 right-0 flex justify-center items-center gap-2.5 z-30">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              aria-label={`Aller au slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex
                  ? 'w-7 bg-[#D95F47]'
                  : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

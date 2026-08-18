import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Menu, X, Sparkles, Heart, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FaqModal } from './FaqModal';

export const Header: React.FC = () => {
  const { totalItemsCount, currentPage, setCurrentPage, favorites } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [faqModalOpen, setFaqModalOpen] = useState(false);

  const handleNavClick = (page: 'home' | 'catalog' | 'cart') => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="boutique-header" className="sticky top-0 z-50 bg-[#3F2A1C] border-b-[4px] border-[#B83C2A] shadow-md">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Logo Area */}
        <button
          id="logo-button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group transition-transform active:scale-95 cursor-pointer"
        >
          <div className="w-[44px] h-[44px] rounded-full border-[1.5px] border-white/30 flex items-center justify-center font-serif-cormorant text-[19px] font-bold italic text-white group-hover:border-[#D95F47] group-hover:bg-[#B83C2A]/20 transition-all">
            MB
          </div>
          <div>
            <div className="font-serif-cormorant text-[22px] sm:text-[24px] font-medium text-white tracking-wide leading-none group-hover:text-[#E8D8B8] transition-colors">
              Ma Boutique
            </div>
            <div className="text-[9px] font-condensed tracking-[2.5px] uppercase text-white/50 font-semibold mt-0.5">
              Atelier &amp; Créations
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-7">
          <button
            id="nav-link-home"
            onClick={() => handleNavClick('home')}
            className={`font-condensed text-[14px] font-semibold tracking-[1.5px] uppercase py-1 border-b-2 transition-all cursor-pointer ${
              currentPage === 'home'
                ? 'text-white border-[#D95F47]'
                : 'text-white/70 border-transparent hover:text-white hover:border-[#D95F47]/60'
            }`}
          >
            Accueil
          </button>
          <button
            id="nav-link-catalog"
            onClick={() => handleNavClick('catalog')}
            className={`font-condensed text-[14px] font-semibold tracking-[1.5px] uppercase py-1 border-b-2 transition-all cursor-pointer ${
              currentPage === 'catalog'
                ? 'text-white border-[#D95F47]'
                : 'text-white/70 border-transparent hover:text-white hover:border-[#D95F47]/60'
            }`}
          >
            Catalogue
          </button>
          <button
            id="nav-link-cart"
            onClick={() => handleNavClick('cart')}
            className={`font-condensed text-[14px] font-semibold tracking-[1.5px] uppercase py-1 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              currentPage === 'cart'
                ? 'text-white border-[#D95F47]'
                : 'text-white/70 border-transparent hover:text-white hover:border-[#D95F47]/60'
            }`}
          >
            Panier
            {totalItemsCount > 0 && (
              <span className="text-[11px] bg-[#B83C2A] text-white px-1.5 py-0.2 rounded-full font-bold">
                {totalItemsCount}
              </span>
            )}
          </button>
          <button
            id="nav-link-faq"
            onClick={() => setFaqModalOpen(true)}
            className="font-condensed text-[14px] font-semibold tracking-[1.5px] uppercase py-1 border-b-2 border-transparent text-white/70 hover:text-white hover:border-[#D95F47]/60 transition-all cursor-pointer flex items-center gap-1"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#C8A95F]" />
            <span>FAQ &amp; Délais</span>
          </button>
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden lg:flex items-center gap-2 text-white/50 text-[11px] font-condensed tracking-wider uppercase border border-white/10 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A95F]" />
            <span>Fait Main à Abidjan</span>
          </div>

          {/* Cart Icon with badge */}
          <button
            id="header-cart-btn"
            onClick={() => handleNavClick('cart')}
            aria-label="Voir le panier"
            className="relative text-white p-2 hover:text-[#E8D8B8] transition-colors group flex items-center"
          >
            <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
            <span
              id="cartCountBadge"
              className="absolute -top-1 -right-1 bg-[#B83C2A] text-white text-[10px] font-bold w-[19px] h-[19px] rounded-full flex items-center justify-center font-sans-dm shadow-sm"
            >
              {totalItemsCount}
            </span>
          </button>

          {/* Mobile hamburger button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white/80 hover:text-white p-1"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Signature Wax Divider */}
      <div className="wax-divider" />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#3F2A1C] border-b border-white/10 overflow-hidden px-6 py-4 flex flex-col gap-3"
          >
            <button
              onClick={() => handleNavClick('home')}
              className={`text-left font-condensed text-[16px] uppercase tracking-wider py-2 ${
                currentPage === 'home' ? 'text-[#D95F47] font-bold' : 'text-white/80'
              }`}
            >
              Accueil
            </button>
            <button
              onClick={() => handleNavClick('catalog')}
              className={`text-left font-condensed text-[16px] uppercase tracking-wider py-2 ${
                currentPage === 'catalog' ? 'text-[#D95F47] font-bold' : 'text-white/80'
              }`}
            >
              Catalogue complet
            </button>
            <button
              onClick={() => handleNavClick('cart')}
              className={`text-left font-condensed text-[16px] uppercase tracking-wider py-2 flex items-center justify-between ${
                currentPage === 'cart' ? 'text-[#D95F47] font-bold' : 'text-white/80'
              }`}
            >
              <span>Bon de Commande (Panier)</span>
              <span className="bg-[#B83C2A] text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {totalItemsCount}
              </span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setFaqModalOpen(true);
              }}
              className="text-left font-condensed text-[16px] uppercase tracking-wider py-2 text-[#E8D8B8] flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4 text-[#C8A95F]" />
              <span>FAQ · Délais &amp; Zones de livraison</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header FAQ Modal */}
      <FaqModal isOpen={faqModalOpen} onClose={() => setFaqModalOpen(false)} />
    </header>
  );
};

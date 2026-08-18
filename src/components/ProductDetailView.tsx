import React, { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import { PaymentLogoBadge } from './PaymentLogos';
import { FaqModal } from './FaqModal';
import { ArrowLeft, Heart, Check, ShieldCheck, Truck, Gift, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductDetailViewProps {
  product: Product;
  onBack?: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product, onBack }) => {
  const { addToCart, isFavorite, toggleFavorite, setCurrentPage } = useCart();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Or & Brun');
  const [selectedSize, setSelectedSize] = useState(product.sizes.includes('M') ? 'M' : product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [isFaqOpen, setIsFaqOpen] = useState(false);

  const favorite = isFavorite(product.id);

  const currentImage = product.images[selectedPhotoIndex] || product.img;

  const handleQtyChange = (delta: number) => {
    setQty((prev) => Math.max(1, Math.min(8, prev + delta)));
  };

  const handleAddToCart = () => {
    addToCart(product, qty, selectedColor, selectedSize);
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-[#F2EBE0] relative">
      {/* Back button header for mobile & desktop */}
      <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => {
            if (onBack) onBack();
            else setCurrentPage('catalog');
          }}
          className="inline-flex items-center gap-2 font-condensed text-xs uppercase tracking-[2px] font-bold text-[#5C3A1E] hover:text-[#B83C2A] transition-colors py-1 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux collections</span>
        </button>

        <div className="text-xs font-serif-cormorant italic text-[#9A8570]">
          Ma Boutique · Haute Couture &amp; Créations
        </div>
      </div>

      {/* Main Plateau Layout */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[52%_48%] min-h-[750px] lg:h-[calc(100vh-130px)] rounded-[20px] overflow-hidden border border-[#DDD4C2] shadow-xl bg-[#FEFAF4]">
        {/* ══ COLONNE GAUCHE : PHOTO FIXE / GALLERY ══ */}
        <div className="relative bg-[#3F2A1C] overflow-hidden min-h-[380px] lg:min-h-full flex items-center justify-center">
          <motion.img
            key={currentImage}
            initial={{ opacity: 0.7, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            src={currentImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />

          {/* Overlay dégradé bas */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A1E10]/85 via-[#2A1E10]/30 to-transparent pointer-events-none" />

          {/* Badge coin haut gauche (Clip path) */}
          <div
            className="absolute top-0 left-0 bg-[#B83C2A] text-white px-5 py-2.5 z-10 shadow-md"
            style={{ clipPath: 'polygon(0 0, 100% 0, 92% 100%, 0 100%)' }}
          >
            <span className="font-condensed text-[11px] font-bold tracking-[2px] uppercase">
              {product.editionBadge || 'Édition Limitée'}
            </span>
          </div>

          {/* Logo marque sur la photo */}
          <div className="absolute top-4 right-5 flex items-center gap-2.5 z-10">
            <div className="w-10 h-10 rounded-full border-[1.5px] border-white/50 flex items-center justify-center font-serif-cormorant text-[15px] font-bold italic text-white backdrop-blur-md bg-white/10 shadow-sm">
              MB
            </div>
            <div>
              <div className="font-serif-cormorant text-[17px] font-medium text-white leading-none">
                Ma Boutique
              </div>
              <div className="text-[10px] text-white/50 tracking-[1.5px] uppercase font-condensed">
                Atelier · Couture
              </div>
            </div>
          </div>

          {/* Miniatures photo bas gauche */}
          <div className="absolute bottom-5 left-4 sm:left-6 flex items-center gap-2 z-10">
            {product.images.map((imgSrc, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPhotoIndex(idx)}
                aria-label={`Vue ${idx + 1}`}
                className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shadow-md ${
                  selectedPhotoIndex === idx
                    ? 'border-white scale-105 ring-2 ring-[#B83C2A]'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img src={imgSrc} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Numéro de pièce bas droit */}
          <div className="absolute bottom-5 right-5 font-condensed text-[11px] font-semibold tracking-[2px] text-white/60 uppercase z-10 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded">
            {product.serialNumber || 'N° 031 / 120'}
          </div>
        </div>

        {/* ══ COLONNE DROITE : SCROLL INDÉPENDANT ══ */}
        <div className="bg-[#FEFAF4] border-t lg:border-t-0 lg:border-l border-[#DDD4C2] flex flex-col justify-between overflow-y-auto max-h-[calc(100vh-130px)]">
          <div>
            {/* En-tête */}
            <div className="p-6 sm:p-7 border-b border-[#DDD4C2] sticky top-0 bg-[#FEFAF4]/95 backdrop-blur-md z-20 flex justify-between items-start gap-4">
              <div>
                <div className="font-condensed text-[11px] font-bold tracking-[2.5px] uppercase text-[#B83C2A] mb-1">
                  {product.categoryTag || product.category}
                </div>
                <h1 className="font-serif-cormorant text-3xl sm:text-4xl font-medium text-[#2A1E10] leading-tight">
                  {product.name.split(' ')[0]} <br className="hidden sm:inline" />
                  <em className="font-serif-cormorant italic text-[#6B4A30]">
                    {product.name.split(' ').slice(1).join(' ') || product.subtitle}
                  </em>
                </h1>
              </div>

              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <button
                  id="favBtn"
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Favori"
                  className={`w-10 h-10 rounded-full border-[1.5px] flex items-center justify-center text-base transition-all cursor-pointer ${
                    favorite
                      ? 'border-[#B83C2A] bg-[#B83C2A] text-white'
                      : 'border-[#DDD4C2] text-[#9A8570] hover:border-[#B83C2A] hover:text-[#B83C2A]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
                </button>
                <span className="font-condensed text-[10px] tracking-[1.5px] text-[#9A8570] uppercase">
                  Réf. BL-{product.id.toString().padStart(3, '0')}
                </span>
              </div>
            </div>

            {/* Section Prix */}
            <div className="px-6 sm:px-7 py-5 bg-[#E8D8B8]/50 border-b border-[#DDD4C2] flex items-center justify-between gap-4">
              <div className="font-serif-cormorant text-4xl sm:text-5xl font-semibold text-[#8A2A1C] leading-none flex items-baseline">
                <sup className="text-lg mr-1 font-normal font-sans-dm">CFA</sup>
                <span>{product.price.toLocaleString('fr-FR')}</span>
              </div>

              <div className="flex flex-col items-end gap-1">
                <div className="text-sm text-[#9A8570] line-through font-sans-dm">
                  {formatPrice(product.oldPrice)}
                </div>
                <span className="bg-[#B83C2A] text-white text-[12px] font-bold px-3 py-0.5 rounded-sm font-condensed tracking-wider shadow-xs">
                  {product.badge}
                </span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[#B83C2A] text-xs">★★★★★</span>
                  <span className="text-xs text-[#9A8570] font-sans-dm font-medium">
                    {product.rating} · {product.reviews} avis
                  </span>
                </div>
              </div>
            </div>

            {/* Wax Strip */}
            <div className="wax-divider-thin" />

            {/* Section Coloris */}
            <div className="px-6 sm:px-7 py-5 border-b border-[#DDD4C2]">
              <div className="font-condensed text-[11px] font-bold tracking-[2.5px] uppercase text-[#9A8570] mb-3 flex items-center gap-2">
                <span>Coloris</span>
                <div className="flex-1 h-[1px] bg-[#DDD4C2]" />
              </div>

              <div className="flex gap-4 flex-wrap">
                {product.colors.map((c) => {
                  const isSelected = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className="group flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <div
                        className={`w-9 h-9 rounded-md transition-all ${
                          isSelected
                            ? 'ring-2 ring-[#3F2A1C] ring-offset-2 ring-offset-[#FEFAF4] scale-105'
                            : 'opacity-85 group-hover:opacity-100'
                        }`}
                        style={{ background: c.gradient }}
                      />
                      <span
                        className={`text-[10px] font-condensed tracking-wider uppercase font-semibold ${
                          isSelected ? 'text-[#3F2A1C]' : 'text-[#9A8570]'
                        }`}
                      >
                        {c.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section Tailles */}
            <div className="px-6 sm:px-7 py-5 border-b border-[#DDD4C2]">
              <div className="font-condensed text-[11px] font-bold tracking-[2.5px] uppercase text-[#9A8570] mb-3 flex items-center gap-2">
                <span>Taille disponible</span>
                <div className="flex-1 h-[1px] bg-[#DDD4C2]" />
              </div>

              <div className="flex gap-2.5 flex-wrap">
                {product.sizes.map((size) => {
                  const isUnavailable = product.unavailableSizes?.includes(size);
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      disabled={isUnavailable}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[46px] px-4 py-2 rounded-md font-sans-dm text-[13px] font-medium transition-all cursor-pointer ${
                        isUnavailable
                          ? 'opacity-35 line-through cursor-not-allowed border border-dashed border-[#DDD4C2] text-[#9A8570]'
                          : isSelected
                          ? 'bg-[#3F2A1C] text-white border border-[#3F2A1C] shadow-sm'
                          : 'border border-[#DDD4C2] text-[#6B4A30] hover:border-[#D95F47] hover:text-[#B83C2A]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Histoire de la pièce */}
            <div className="px-6 sm:px-7 py-5 border-b border-[#DDD4C2]">
              <div className="font-condensed text-[11px] font-bold tracking-[2.5px] uppercase text-[#9A8570] mb-2 flex items-center gap-2">
                <span>Histoire de la pièce</span>
                <div className="flex-1 h-[1px] bg-[#DDD4C2]" />
              </div>
              <p className="font-serif-cormorant text-[17px] font-light italic text-[#3F2A1C] leading-relaxed">
                {product.story}
              </p>
            </div>

            {/* Savoir-faire & Atouts */}
            <div className="px-6 sm:px-7 py-5 border-b border-[#DDD4C2]">
              <div className="font-condensed text-[11px] font-bold tracking-[2.5px] uppercase text-[#9A8570] mb-3 flex items-center gap-2">
                <span>Savoir-faire artisanal</span>
                <div className="flex-1 h-[1px] bg-[#DDD4C2]" />
              </div>

              <div className="flex flex-col gap-3">
                {product.craftsmanship.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#E8D8B8] flex items-center justify-center text-sm shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div className="text-[13px] text-[#6B4A30] leading-snug">
                      <strong className="font-medium text-[#2A1E10] block">
                        {item.title}
                      </strong>
                      <span>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags stock & assurances */}
            <div className="px-6 sm:px-7 py-4">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#EAF2EC] text-[#1E5A30] text-[11px] font-semibold px-3 py-1 rounded-sm">
                  <Check className="w-3.5 h-3.5" /> En stock · {product.inStockCount} pièces
                  restantes
                </span>
                <button
                  type="button"
                  onClick={() => setIsFaqOpen(true)}
                  className="inline-flex items-center gap-1.5 bg-[#FEF0EA] hover:bg-[#FDDDD0] text-[#8A2A1C] text-[11px] font-semibold px-3 py-1 rounded-sm transition-colors cursor-pointer"
                  title="Voir les zones et délais de livraison"
                >
                  <Truck className="w-3.5 h-3.5" /> {product.deliveryTime}
                  <HelpCircle className="w-3 h-3 text-[#B83C2A] ml-0.5" />
                </button>
                <span className="inline-flex items-center gap-1.5 bg-[#F2EBE0] text-[#5C3A1E] text-[11px] font-semibold px-3 py-1 rounded-sm">
                  <Gift className="w-3.5 h-3.5" /> Coffret prestige offert
                </span>
              </div>
            </div>
          </div>

          {/* ══ PIED FIXE COMMANDE ══ */}
          <div className="sticky bottom-0 bg-[#3F2A1C] border-t border-white/10 p-5 sm:px-7 z-30">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <span className="font-condensed text-[11px] font-semibold tracking-[2px] uppercase text-white/40">
                  Quantité
                </span>
                <div className="flex items-center border border-white/20 rounded-md overflow-hidden bg-black/20">
                  <button
                    onClick={() => handleQtyChange(-1)}
                    className="w-8 h-8 flex items-center justify-center text-white/70 hover:bg-white/10 cursor-pointer font-bold"
                  >
                    −
                  </button>
                  <span className="w-8 h-8 flex items-center justify-center font-serif-cormorant text-lg text-white font-medium border-x border-white/15">
                    {qty}
                  </span>
                  <button
                    onClick={() => handleQtyChange(1)}
                    className="w-8 h-8 flex items-center justify-center text-white/70 hover:bg-white/10 cursor-pointer font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-right">
                <div className="text-[10px] tracking-[1.5px] uppercase text-white/40 font-condensed">
                  Total pièce{qty > 1 ? 's' : ''}
                </div>
                <div className="font-serif-cormorant text-2xl font-semibold text-white">
                  {formatPrice(product.price * qty)}
                </div>
              </div>
            </div>

            {/* Bouton Ajouter au panier */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#B83C2A] hover:bg-[#D95F47] text-white py-3.5 px-6 rounded-md font-sans-dm font-semibold text-sm tracking-wide transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>🛍 Ajouter au panier</span>
            </button>

            {/* Mobile payment badges */}
            <div className="flex items-center justify-center gap-2 mt-2.5 text-[11px] text-white/70 font-medium">
              <span className="bg-white/10 border border-white/15 px-2 py-1 rounded flex items-center gap-1.5">
                <PaymentLogoBadge type="wave" size="sm" /> Wave
              </span>
              <span className="bg-white/10 border border-white/15 px-2 py-1 rounded flex items-center gap-1.5">
                <PaymentLogoBadge type="orange_money" size="sm" /> Orange Money
              </span>
              <span className="bg-white/10 border border-white/15 px-2 py-1 rounded flex items-center gap-1.5">
                <PaymentLogoBadge type="mtn_momo" size="sm" /> MTN MoMo
              </span>
              <span className="bg-white/10 border border-white/15 px-2 py-1 rounded flex items-center gap-1.5">
                <PaymentLogoBadge type="visa_mastercard" size="sm" /> Visa / Mastercard
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Modal */}
      <FaqModal isOpen={isFaqOpen} onClose={() => setIsFaqOpen(false)} />
    </div>
  );
};

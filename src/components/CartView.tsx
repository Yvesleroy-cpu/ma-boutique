import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { DELIVERY_OPTIONS, formatPrice } from '../data/products';
import { BerlunySpinner } from './BerlunySpinner';
import { FaqModal } from './FaqModal';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle, Tag, Sparkles, FileText, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';

interface CartViewProps {
  onExplore?: () => void;
}

export const CartView: React.FC<CartViewProps> = ({ onExplore }) => {
  const {
    cart,
    updateQty,
    removeItem,
    clearCart,
    appliedPromo,
    applyPromo,
    removePromo,
    selectedDelivery,
    setDelivery,
    subtotal,
    discountAmount,
    deliveryPrice,
    totalPrice,
    totalItemsCount,
    setCurrentPage,
    showToast
  } = useCart();

  const [promoInput, setPromoInput] = useState(appliedPromo?.code || 'ALAFIA15');
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderRefNumber, setOrderRefNumber] = useState('');
  const [isFaqOpen, setIsFaqOpen] = useState(false);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    const res = applyPromo(promoInput);
    if (!res.success) {
      showToast(res.message);
    }
  };

  const handleCommander = () => {
    if (cart.length === 0) {
      showToast('Votre panier est vide');
      return;
    }

    setIsOrdering(true);

    // Trigger celebratory confetti after delay
    setTimeout(() => {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#B83C2A', '#E8D8B8', '#2A5C3A', '#C8A95F']
        });
      } catch {
        // ignore
      }

      const generatedRef = `MB-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderRefNumber(generatedRef);
      setIsOrdering(false);
      setOrderComplete(true);
      showToast('✨ Commande confirmée avec succès !');
    }, 1400);
  };

  const handleResetAfterOrder = () => {
    setOrderComplete(false);
    clearCart();
    setCurrentPage('home');
  };

  return (
    <div className="w-full">
      {/* Head Banner / Sub-Header - Couleur du corps de page */}
      <div className="bg-[#F2EBE0] border-b border-[#DDD4C2] text-[#2A1E10]">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#E8D8B8] border border-[#DDD4C2] flex items-center justify-center">
              <FileText className="w-3.5 h-3.5 text-[#8A2A1C]" />
            </div>
            <span className="font-condensed text-xs sm:text-sm font-bold tracking-[2.5px] uppercase text-[#3F2A1C]">
              Bon de commande officiel
            </span>
          </div>

          <div
            id="headBadge"
            className="bg-[#B83C2A] font-condensed text-[12px] font-bold tracking-wider uppercase text-white px-3.5 py-1 rounded-sm shadow-sm"
          >
            {totalItemsCount} article{totalItemsCount > 1 ? 's' : ''}
          </div>
        </div>

        <div className="wax-divider-thin" />
      </div>

      {/* 3-Column Main Grid */}
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_310px_310px] min-h-[calc(100vh-140px)] border-x border-[#DDD4C2] bg-[#F2EBE0]">
        {/* ══ COLONNE 1 : MES ARTICLES ══ */}
        <div className="bg-[#FEFAF4] border-b lg:border-b-0 lg:border-r border-[#DDD4C2] flex flex-col">
          <div className="px-6 py-4 border-b border-[#DDD4C2] sticky top-0 bg-[#FEFAF4]/95 backdrop-blur-xs z-10 flex items-center justify-between">
            <h2 className="font-condensed text-[12px] font-bold tracking-[2.5px] uppercase text-[#9A8570]">
              Mes articles sélectionnés
            </h2>
            <span id="artCount" className="font-serif-cormorant text-[15px] font-semibold text-[#B83C2A]">
              {totalItemsCount} pièce{totalItemsCount > 1 ? 's' : ''}
            </span>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#DDD4C2]">
            {cart.length === 0 ? (
              <div className="py-20 px-8 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#E8D8B8]/40 flex items-center justify-center text-3xl mb-4 text-[#9A8570]">
                  🛒
                </div>
                <h3 className="font-serif-cormorant text-2xl font-medium text-[#3F2A1C]">
                  Votre panier est actuellement vide
                </h3>
                <p className="text-sm text-[#9A8570] font-sans-dm max-w-sm mt-2 mb-6">
                  Découvrez nos créations d'exception confectionnées à la main dans notre atelier d'Abidjan.
                </p>
                <button
                  onClick={() => (onExplore ? onExplore() : setCurrentPage('catalog'))}
                  className="bg-[#3F2A1C] hover:bg-[#B83C2A] text-white font-condensed tracking-wider uppercase text-xs font-bold px-6 py-3 rounded-full transition-all cursor-pointer shadow-sm"
                >
                  Explorer le catalogue →
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 grid grid-cols-[80px_1fr] gap-4 items-start hover:bg-[#E8D8B8]/15 transition-colors group"
                >
                  {/* Item Image with Discount badge */}
                  <div className="w-[80px] h-[96px] rounded-md overflow-hidden border border-[#DDD4C2] relative shrink-0 bg-[#3F2A1C]">
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    {item.disc && (
                      <span className="absolute top-1 left-0 bg-[#B83C2A] font-condensed text-[9px] font-bold text-white px-1.5 py-0.5 shadow-xs">
                        {item.disc}
                      </span>
                    )}
                  </div>

                  {/* Item Info */}
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="font-condensed text-[10px] font-bold tracking-[2px] uppercase text-[#9A8570]">
                        {item.category}
                      </div>
                      <h4 className="font-serif-cormorant text-[18px] font-semibold text-[#2A1E10] leading-snug">
                        {item.name}
                      </h4>
                      <div className="text-[11px] text-[#9A8570] italic mb-3">
                        {item.variant}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 mt-1">
                      {/* Quantity Controller */}
                      <div className="flex items-center border-[1.5px] border-[#DDD4C2] rounded-md overflow-hidden bg-white">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-[#6B4A30] hover:bg-[#E8D8B8] font-bold text-sm cursor-pointer transition-colors"
                          aria-label="Diminuer quantité"
                        >
                          −
                        </button>
                        <span className="w-7 h-7 flex items-center justify-center font-serif-cormorant text-base font-medium text-[#2A1E10] border-x border-[#DDD4C2]">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#6B4A30] hover:bg-[#E8D8B8] font-bold text-sm cursor-pointer transition-colors"
                          aria-label="Augmenter quantité"
                        >
                          +
                        </button>
                      </div>

                      {/* Prices */}
                      <div className="text-right">
                        <div className="font-serif-cormorant text-base font-bold text-[#8A2A1C]">
                          {formatPrice(item.price)}
                        </div>
                        {item.oldPrice > item.price && (
                          <div className="text-[11px] text-[#9A8570] line-through font-sans-dm">
                            {formatPrice(item.oldPrice)}
                          </div>
                        )}
                        <div className="font-condensed text-[11px] font-bold text-[#3F2A1C] bg-[#E8D8B8] px-2 py-0.5 rounded-sm inline-block mt-1">
                          Ligne: {formatPrice(item.price * item.qty)}
                        </div>
                      </div>
                    </div>

                    {/* Delete button */}
                    <div className="mt-2 text-right">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[11px] text-[#9A8570] hover:text-[#B83C2A] transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Retirer l'article</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ══ COLONNE 2 : RÉCAPITULATIF ══ */}
        <div className="bg-[#F2EBE0] border-b lg:border-b-0 lg:border-r border-[#DDD4C2] p-5 sm:p-6 overflow-y-auto">
          <div className="font-condensed text-[12px] font-bold tracking-[2.5px] uppercase text-[#9A8570] pb-3 border-b border-[#DDD4C2] mb-5">
            Récapitulatif de commande
          </div>

          {/* Line by line summary */}
          <div className="space-y-3 font-sans-dm text-[13px]">
            <div className="flex justify-between items-baseline text-[#6B4A30] pb-2 border-b border-[#DDD4C2]/50">
              <span>Sous-total</span>
              <span className="font-medium text-[#2A1E10]">{formatPrice(subtotal)}</span>
            </div>

            {appliedPromo && (
              <div className="flex justify-between items-baseline text-[#2A5C3A] font-medium pb-2 border-b border-[#DDD4C2]/50">
                <span className="flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" />
                  Code {appliedPromo.code} (−{appliedPromo.discountPercentage}%)
                </span>
                <span>− {formatPrice(discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between items-baseline text-[#6B4A30] pb-2 border-b border-[#DDD4C2]/50">
              <span>Frais de livraison</span>
              <span className={deliveryPrice === 0 ? 'text-[#2A5C3A] font-semibold' : 'font-medium'}>
                {deliveryPrice === 0 ? 'Offerte' : formatPrice(deliveryPrice)}
              </span>
            </div>

            <div className="pt-2 border-t-2 border-[#DDD4C2] flex justify-between items-baseline">
              <span className="font-serif-cormorant text-xl font-medium text-[#2A1E10]">Total</span>
              <span className="font-serif-cormorant text-2xl sm:text-3xl font-bold text-[#8A2A1C]">
                {formatPrice(totalPrice)}
              </span>
            </div>
          </div>

          {/* Promo code box */}
          <div className="mt-6 border-[1.5px] border-dashed border-[#DDD4C2] rounded-lg p-4 bg-[#FEFAF4]/60">
            <div className="font-condensed text-[10px] font-bold tracking-[2px] uppercase text-[#9A8570] mb-2 flex items-center justify-between">
              <span>Code Privilège / Promo</span>
              {appliedPromo && (
                <button
                  onClick={removePromo}
                  className="text-[10px] text-[#B83C2A] hover:underline cursor-pointer lowercase"
                >
                  retirer
                </button>
              )}
            </div>

            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                placeholder="Ex: ALAFIA15"
                className="flex-1 bg-white border border-[#DDD4C2] rounded-md px-3 py-2 text-xs font-medium text-[#2A1E10] uppercase tracking-wider focus:outline-none focus:border-[#B83C2A]"
              />
              <button
                type="submit"
                className="bg-[#3F2A1C] hover:bg-[#8A2A1C] text-white font-sans-dm text-xs font-medium px-3.5 py-2 rounded-md transition-colors cursor-pointer"
              >
                Appliquer
              </button>
            </form>

            {appliedPromo && (
              <div className="flex items-center gap-1.5 mt-2.5 text-[11px] text-[#2A5C3A] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2A5C3A]" />
                <span>{appliedPromo.description}</span>
              </div>
            )}
          </div>

          {/* Mini list items summary */}
          {cart.length > 0 && (
            <div className="mt-6 pt-4 border-t border-[#DDD4C2]">
              <div className="font-condensed text-[10px] font-bold tracking-[2px] uppercase text-[#9A8570] mb-3">
                Détail des pièces ({cart.length})
              </div>
              <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2.5 py-1.5 border-b border-[#DDD4C2]/40 text-xs"
                  >
                    <div className="w-9 h-9 rounded overflow-hidden shrink-0 border border-[#DDD4C2]">
                      <img src={item.img} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-serif-cormorant font-medium text-[#2A1E10] truncate">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-[#9A8570] truncate">
                        x{item.qty} · {item.color}
                      </div>
                    </div>
                    <div className="font-serif-cormorant font-bold text-[#8A2A1C] shrink-0">
                      {formatPrice(item.price * item.qty)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ══ COLONNE 3 : LIVRAISON + PAIEMENT ══ */}
        <div className="bg-[#3F2A1C] text-white p-5 sm:p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Mode de livraison */}
            <div className="flex items-center justify-between font-condensed text-[11px] font-bold tracking-[2.5px] uppercase text-white/40 pb-2 border-b border-white/10 mb-3.5">
              <span>Mode de livraison</span>
              <button
                type="button"
                onClick={() => setIsFaqOpen(true)}
                className="text-[#E8D8B8] hover:text-white font-condensed tracking-wider text-[10px] uppercase flex items-center gap-1 cursor-pointer transition-colors"
              >
                <HelpCircle className="w-3 h-3" />
                <span>Délais &amp; Zones</span>
              </button>
            </div>

            <div className="space-y-2 mb-6">
              {DELIVERY_OPTIONS.map((opt) => {
                const isSelected = selectedDelivery.id === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setDelivery(opt)}
                    className={`p-3 rounded-md border transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? 'border-[#D95F47] bg-[#B83C2A]/20'
                        : 'border-white/10 hover:border-white/25 bg-black/10'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-[#D95F47]' : 'border-white/30'
                      }`}
                    >
                      {isSelected && <div className="w-2 h-2 rounded-full bg-[#D95F47]" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium text-white leading-tight">
                        {opt.name}
                      </div>
                      <div className="text-[11px] text-white/50 truncate">{opt.desc}</div>
                    </div>

                    <div
                      className={`font-serif-cormorant text-sm font-semibold shrink-0 ${
                        isSelected ? 'text-[#D95F47]' : 'text-white/60'
                      }`}
                    >
                      {opt.price === 0 ? 'Offerte' : formatPrice(opt.price)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total final Box */}
            <div className="bg-white/5 border border-white/10 rounded-md p-4 mb-4">
              <div className="font-condensed text-[10px] font-bold tracking-[2px] uppercase text-white/40 mb-1">
                Montant total à régler
              </div>
              <div className="font-serif-cormorant text-3xl sm:text-4xl font-bold text-white">
                {formatPrice(totalPrice)}
              </div>
              <div className="text-[10px] text-white/40 mt-1">
                Toutes taxes comprises · Certificat d'authenticité inclus
              </div>
            </div>
          </div>

          {/* Commander Button */}
          <div className="mt-4">
            <button
              id="checkoutBtn"
              disabled={isOrdering || cart.length === 0}
              onClick={handleCommander}
              className={`w-full bg-[#B83C2A] hover:bg-[#D95F47] text-white font-sans-dm font-semibold text-sm py-4 px-6 rounded-md transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer shadow-lg active:scale-98 ${
                isOrdering || cart.length === 0 ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {isOrdering ? (
                <div className="flex items-center gap-2.5">
                  <BerlunySpinner size="sm" label="" sublabel="" theme="dark" />
                  <span className="font-condensed uppercase tracking-wider text-xs">Validation en cours...</span>
                </div>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Confirmer la commande</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] font-condensed tracking-wider uppercase text-white/35">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C8A95F]" />
              <span>Paiement sécurisé · Livraison garantie Abidjan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Confirmation Modal */}
      {orderComplete && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#FEFAF4] border border-[#DDD4C2] max-w-md w-full rounded-2xl p-6 sm:p-8 text-center shadow-2xl relative"
          >
            <div className="w-16 h-16 rounded-full bg-[#2A5C3A]/15 text-[#2A5C3A] flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10" />
            </div>

            <span className="font-condensed text-xs font-bold uppercase tracking-[2.5px] text-[#B83C2A]">
              Ma Boutique · Atelier &amp; Créations
            </span>

            <h3 className="font-serif-cormorant text-3xl font-medium text-[#2A1E10] mt-1 mb-2">
              Commande confirmée !
            </h3>

            <p className="text-xs sm:text-sm text-[#6B4A30] font-sans-dm mb-4">
              Merci pour votre confiance. Nos maîtres artisans préparent vos pièces avec le plus grand soin.
            </p>

            <div className="bg-[#E8D8B8]/40 border border-[#DDD4C2] rounded-lg p-3 text-left mb-6 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#9A8570]">Référence :</span>
                <span className="font-bold text-[#2A1E10] font-mono">{orderRefNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9A8570]">Mode de livraison :</span>
                <span className="font-medium text-[#2A1E10]">{selectedDelivery.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9A8570]">Règlement :</span>
                <span className="font-medium text-[#2A1E10]">Paiement sécurisé</span>
              </div>
              <div className="flex justify-between border-t border-[#DDD4C2] pt-1.5 font-bold">
                <span>Montant réglé :</span>
                <span className="text-[#8A2A1C]">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <button
              onClick={handleResetAfterOrder}
              className="w-full bg-[#3F2A1C] hover:bg-[#B83C2A] text-white font-condensed uppercase tracking-wider text-sm font-semibold py-3.5 rounded-full transition-all cursor-pointer"
            >
              Retour à la boutique
            </button>
          </motion.div>
        </div>
      )}

      {/* Reassurance FAQ Modal */}
      <FaqModal isOpen={isFaqOpen} onClose={() => setIsFaqOpen(false)} />
    </div>
  );
};

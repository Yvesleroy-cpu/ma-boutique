import React, { useState } from 'react';
import { Sparkles, MapPin, Phone, Mail, Clock, HelpCircle, ShieldCheck, Truck } from 'lucide-react';
import { PaymentLogoBadge } from './PaymentLogos';
import { FaqSection } from './FaqSection';
import { FaqModal } from './FaqModal';

export const Footer: React.FC = () => {
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);

  return (
    <footer id="boutique-footer" className="bg-[#3F2A1C] text-white/70 mt-16 pt-12 pb-8 border-t-4 border-[#B83C2A]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
        
        {/* ══ SECTION FAQ ÉLÉGANTE INTÉGRÉE DANS LE FOOTER ══ */}
        <FaqSection onOpenModal={() => setIsFaqModalOpen(true)} />

        {/* ══ SÉPARATEUR WAX SUBTIL ══ */}
        <div className="my-10 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* ══ 3 COLONNES D'INFORMATIONS ATELIER & SHOWROOM ══ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/10 text-center md:text-left">
          {/* Col 1 : Marque & Vision */}
          <div>
            <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center font-serif-cormorant text-base font-bold italic text-white">
                MB
              </div>
              <div className="font-serif-cormorant text-2xl text-white font-medium">
                Ma Boutique
              </div>
            </div>
            <p className="font-serif-cormorant italic text-sm text-white/60 max-w-sm mx-auto md:mx-0">
              Boutique &amp; atelier de création textile haut de gamme. Confection sur mesure, broderies d'exception et vente de pièces de prestige.
            </p>

            <div className="mt-4 flex items-center justify-center md:justify-start gap-2">
              <button
                onClick={() => setIsFaqModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs text-[#E8D8B8] hover:text-white font-condensed tracking-wider uppercase underline underline-offset-4 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Questions fréquentes &amp; Livraison</span>
              </button>
            </div>
          </div>

          {/* Col 2 : Atelier & Showroom Abidjan */}
          <div className="flex flex-col items-center md:items-start text-xs font-sans-dm space-y-2.5">
            <span className="font-condensed text-xs uppercase tracking-[2px] text-white font-bold mb-1">
              Atelier &amp; Showroom
            </span>
            <div className="flex items-center gap-2 text-white/70">
              <MapPin className="w-4 h-4 text-[#D95F47] shrink-0" />
              <span>Boulevard de Marseille, Zone 4 &amp; Cocody, Abidjan</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Phone className="w-4 h-4 text-[#D95F47] shrink-0" />
              <span>+225 07 00 00 00 00 / WhatsApp Pro</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Clock className="w-4 h-4 text-[#D95F47] shrink-0" />
              <span>Du Lundi au Samedi · 08h30 - 19h00</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Truck className="w-4 h-4 text-[#D95F47] shrink-0" />
              <span>Livraison 24h Abidjan &amp; Expédition Monde DHL</span>
            </div>
          </div>

          {/* Col 3 : Engagements de Qualité & Paiement */}
          <div className="text-center md:text-right">
            <span className="font-condensed text-xs uppercase tracking-[2px] text-white font-bold mb-2 block">
              Engagement Qualité
            </span>
            <p className="text-xs text-white/60 leading-relaxed max-w-xs ml-auto">
              ✓ Tissus authentiques 100% certifiés
              <br />
              ✓ Retouches gratuites en atelier
              <br />
              ✓ Expédition internationale express suivie
            </p>
            <div className="mt-4 flex items-center justify-center md:justify-end gap-2.5">
              <PaymentLogoBadge type="wave" size="sm" />
              <PaymentLogoBadge type="orange_money" size="sm" />
              <PaymentLogoBadge type="mtn_momo" size="sm" />
              <PaymentLogoBadge type="visa_mastercard" size="sm" />
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40 font-sans-dm text-center sm:text-left">
          <div>
            <p>© {new Date().getFullYear()} Ma Boutique · Atelier de création textile — Abidjan, Côte d'Ivoire</p>
            <p className="mt-0.5 font-serif-cormorant italic text-sm text-white/50">
              Tissus d'exception &amp; savoir-faire artisanal ouest-africain
            </p>
          </div>

          <button
            onClick={() => setIsFaqModalOpen(true)}
            className="text-xs text-[#E8D8B8]/80 hover:text-[#E8D8B8] font-condensed tracking-wider uppercase border border-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-white/5 transition-all"
          >
            FAQ &amp; Délais de livraison
          </button>
        </div>
      </div>

      {/* FAQ Modal component */}
      <FaqModal isOpen={isFaqModalOpen} onClose={() => setIsFaqModalOpen(false)} />
    </footer>
  );
};

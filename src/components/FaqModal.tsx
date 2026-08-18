import React, { useState } from 'react';
import { FAQ_DATA } from '../data/faqData';
import { X, Sparkles, Clock, Truck, Globe, Scissors, ShieldCheck, CheckCircle2, MapPin, Phone, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FaqModal: React.FC<FaqModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'confection' | 'livraison' | 'international' | 'service'>('all');
  const [openId, setOpenId] = useState<string | null>('delais-confection');

  if (!isOpen) return null;

  const filteredFaqs = activeTab === 'all'
    ? FAQ_DATA
    : FAQ_DATA.filter((item) => item.category === activeTab);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-[#FEFAF4] border-2 border-[#DDD4C2] rounded-[24px] shadow-2xl flex flex-col overflow-hidden text-[#3F2A1C]"
        >
          {/* Top Decorative Wax Gradient Bar */}
          <div className="h-2 bg-gradient-to-r from-[#B83C2A] via-[#C8A95F] to-[#2A5C3A] shrink-0" />

          {/* Modal Header */}
          <div className="p-5 sm:p-7 border-b border-[#DDD4C2] flex items-start justify-between gap-4 bg-[#F5ECE0]">
            <div>
              <div className="flex items-center gap-2 text-[#B83C2A] text-xs font-condensed tracking-[2.5px] uppercase font-bold mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A95F]" />
                <span>Guide de confection &amp; Expéditions</span>
              </div>
              <h2 className="font-serif-cormorant text-2xl sm:text-3xl font-semibold text-[#2A1E10]">
                Foire Aux Questions · Ma Boutique
              </h2>
              <p className="font-serif-cormorant italic text-sm sm:text-base text-[#6B4A30] mt-0.5">
                Tout savoir sur la fabrication artisanale, les retouches et nos zones de livraison.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/80 border border-[#DDD4C2] flex items-center justify-center text-[#5C3A1E] hover:bg-[#B83C2A] hover:text-white hover:border-[#B83C2A] transition-all cursor-pointer shrink-0 shadow-xs"
              aria-label="Fermer la boîte de dialogue"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Key Trust Highlights Bar */}
          <div className="grid grid-cols-3 divide-x divide-[#DDD4C2] bg-[#FAF5EE] border-b border-[#DDD4C2] py-3 text-center text-xs">
            <div className="px-2">
              <span className="font-condensed font-bold uppercase tracking-wider text-[#B83C2A] block text-[11px]">
                Abidjan
              </span>
              <span className="font-serif-cormorant text-[#2A1E10] text-sm">24h Express</span>
            </div>
            <div className="px-2">
              <span className="font-condensed font-bold uppercase tracking-wider text-[#B83C2A] block text-[11px]">
                Sur-Mesure
              </span>
              <span className="font-serif-cormorant text-[#2A1E10] text-sm">4 à 7 jours</span>
            </div>
            <div className="px-2">
              <span className="font-condensed font-bold uppercase tracking-wider text-[#B83C2A] block text-[11px]">
                International
              </span>
              <span className="font-serif-cormorant text-[#2A1E10] text-sm">DHL 5–9 jours</span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 px-5 sm:px-7 pt-4 pb-2 border-b border-[#DDD4C2]/60 overflow-x-auto scrollbar-none bg-[#FEFAF4]">
            {[
              { id: 'all', label: 'Toutes les questions' },
              { id: 'confection', label: 'Confection & Délais' },
              { id: 'livraison', label: 'Abidjan & CI' },
              { id: 'international', label: 'International' },
              { id: 'service', label: 'Retouches & Coffret' }
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`font-condensed text-xs uppercase tracking-wider font-semibold px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#3F2A1C] text-white shadow-sm'
                      : 'bg-[#EAE1D3] text-[#5C3A1E] hover:bg-[#DDD4C2]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Modal Scrollable Content */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-3.5 flex-1">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-[#DDD4C2] rounded-xl overflow-hidden shadow-xs transition-all hover:border-[#B83C2A]/50"
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full text-left p-4 sm:p-4.5 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-serif-cormorant text-[17px] sm:text-[18px] font-semibold text-[#2A1E10] leading-snug">
                      {faq.question}
                    </span>
                    <span className="text-xs font-condensed uppercase tracking-wider text-[#B83C2A] font-bold shrink-0">
                      {isOpen ? 'Masquer −' : 'Voir +'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden bg-[#FAF5EE]"
                      >
                        <div className="px-4.5 pb-4 pt-1 border-t border-[#DDD4C2]/60 text-[#5C3A1E] font-serif-cormorant text-[15px] sm:text-[16px] leading-relaxed">
                          <p>{faq.answer}</p>
                          {faq.highlight && (
                            <div className="mt-3 inline-flex items-center gap-2 bg-[#E8D8B8]/60 border border-[#DDD4C2] text-[#8A2A1C] text-xs font-condensed tracking-wider uppercase px-3 py-1 rounded-md font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#2A5C3A]" />
                              <span>{faq.highlight}</span>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Assistance Contact Card */}
            <div className="mt-6 bg-[#F2EBE0] border border-[#DDD4C2] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#B83C2A] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-condensed text-xs uppercase tracking-wider font-bold text-[#2A1E10]">
                    Une question sur vos mesures ou votre commande ?
                  </div>
                  <div className="font-serif-cormorant text-xs sm:text-sm text-[#6B4A30]">
                    Notre atelier vous répond 6j/7 sur WhatsApp ou par téléphone.
                  </div>
                </div>
              </div>

              <a
                href="tel:+2250700000000"
                className="bg-[#3F2A1C] hover:bg-[#B83C2A] text-white font-condensed text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer shadow-xs"
              >
                Contacter l'Atelier
              </a>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-4 border-t border-[#DDD4C2] bg-[#FAF5EE] flex items-center justify-between text-xs font-sans-dm text-[#9A8570]">
            <span>Ma Boutique · Atelier &amp; Créations Textiles</span>
            <button
              onClick={onClose}
              className="bg-[#3F2A1C] hover:bg-[#B83C2A] text-white font-condensed uppercase tracking-wider text-xs font-semibold px-5 py-2 rounded-full transition-all cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

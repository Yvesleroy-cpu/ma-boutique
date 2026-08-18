import React, { useState } from 'react';
import { FAQ_DATA, FaqItem } from '../data/faqData';
import { HelpCircle, ChevronDown, Clock, Truck, Globe, Scissors, Sparkles, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqSectionProps {
  onOpenModal?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenModal }) => {
  const [openId, setOpenId] = useState<string | null>('delais-confection');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Toutes les questions', icon: HelpCircle },
    { id: 'confection', label: 'Confection & Délais', icon: Clock },
    { id: 'livraison', label: 'Abidjan & Côte d\'Ivoire', icon: Truck },
    { id: 'international', label: 'International & Diaspora', icon: Globe },
    { id: 'service', label: 'Retouches & Coffret', icon: Scissors },
  ];

  const filteredFaqs = selectedCategory === 'all'
    ? FAQ_DATA
    : FAQ_DATA.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="w-full pt-10 pb-4">
      {/* Header section with refined typography */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/15">
        <div>
          <div className="flex items-center gap-2 text-[#E8D8B8] text-xs font-condensed tracking-[2.5px] uppercase font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A95F]" />
            <span>Foire aux Questions &amp; Engagements</span>
          </div>
          <h3 className="font-serif-cormorant text-2xl sm:text-3xl text-white font-medium">
            Délais de Confection &amp; Zones de Livraison
          </h3>
          <p className="font-serif-cormorant italic text-sm text-white/70 mt-1 max-w-2xl">
            Toutes les réponses pour préparer sereinement vos tenues de cérémonie et commandes sur-mesure.
          </p>
        </div>

        {onOpenModal && (
          <button
            id="open-faq-modal-btn"
            onClick={onOpenModal}
            className="self-start sm:self-auto bg-white/10 hover:bg-[#B83C2A] text-white border border-white/20 hover:border-[#B83C2A] px-4 py-2 rounded-full font-condensed text-xs uppercase tracking-wider font-semibold transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#C8A95F]" />
            <span>Voir le guide complet</span>
          </button>
        )}
      </div>

      {/* Reassurance Key Highlights Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-[#2A1E10]/80 border border-white/10 rounded-xl p-4 flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#B83C2A]/20 border border-[#B83C2A]/40 flex items-center justify-center text-[#E8D8B8] shrink-0 mt-0.5">
            <Clock className="w-4 h-4 text-[#D95F47]" />
          </div>
          <div>
            <div className="font-condensed text-xs uppercase tracking-wider text-white font-bold">
              Confection &amp; Stock
            </div>
            <div className="font-serif-cormorant text-sm text-white/75 mt-0.5">
              Expédition sous <strong>24h à 48h</strong> pour le stock, <strong>4 à 7j</strong> pour le sur-mesure.
            </div>
          </div>
        </div>

        <div className="bg-[#2A1E10]/80 border border-white/10 rounded-xl p-4 flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#B83C2A]/20 border border-[#B83C2A]/40 flex items-center justify-center text-[#E8D8B8] shrink-0 mt-0.5">
            <Truck className="w-4 h-4 text-[#D95F47]" />
          </div>
          <div>
            <div className="font-condensed text-xs uppercase tracking-wider text-white font-bold">
              Abidjan &amp; Intérieur
            </div>
            <div className="font-serif-cormorant text-sm text-white/75 mt-0.5">
              Livraison privée toutes communes en <strong>24h</strong>, <strong>2 à 4j</strong> vers l'intérieur.
            </div>
          </div>
        </div>

        <div className="bg-[#2A1E10]/80 border border-white/10 rounded-xl p-4 flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#B83C2A]/20 border border-[#B83C2A]/40 flex items-center justify-center text-[#E8D8B8] shrink-0 mt-0.5">
            <Globe className="w-4 h-4 text-[#D95F47]" />
          </div>
          <div>
            <div className="font-condensed text-xs uppercase tracking-wider text-white font-bold">
              International Express
            </div>
            <div className="font-serif-cormorant text-sm text-white/75 mt-0.5">
              Envoi sous <strong>5 à 9 jours</strong> avec suivi sécurisé DHL vers plus de 45 pays.
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`font-condensed text-xs uppercase tracking-wider font-semibold px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer border ${
                isSelected
                  ? 'bg-[#B83C2A] text-white border-[#D95F47] shadow-sm'
                  : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-[#2E2015] border border-white/10 rounded-xl overflow-hidden transition-all duration-200 hover:border-white/20"
            >
              <button
                onClick={() => toggleItem(faq.id)}
                className="w-full text-left p-4 sm:px-5 sm:py-4 flex items-center justify-between gap-4 cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="font-serif-cormorant text-[17px] sm:text-[18px] text-white font-medium leading-snug">
                  {faq.question}
                </span>
                <div
                  className={`w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-white/70 transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-180 bg-[#B83C2A] text-white' : ''
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 pt-1 border-t border-white/10 text-white/80 font-serif-cormorant text-[15px] sm:text-[16px] leading-relaxed">
                      <p>{faq.answer}</p>
                      {faq.highlight && (
                        <div className="mt-2.5 inline-flex items-center gap-2 bg-[#B83C2A]/20 border border-[#B83C2A]/40 text-[#E8D8B8] text-xs font-condensed tracking-wider uppercase px-3 py-1 rounded-md">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#C8A95F]" />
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
      </div>
    </section>
  );
};

import React from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import { ShoppingBag, Star, Heart, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart, openProduct, isFavorite, toggleFavorite } = useCart();
  const favorite = isFavorite(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group bg-[#FEFAF4] rounded-[20px] overflow-hidden border border-[#E1D6C6] shadow-[0_8px_20px_rgba(0,0,0,0.03),0_2px_4px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_35px_-12px_rgba(0,0,0,0.15)] hover:border-[#D95F47] transition-all duration-300 flex flex-col justify-between"
    >
      {/* Image Container with clickable trigger */}
      <div className="relative h-[300px] overflow-hidden bg-[#3F2A1C] cursor-pointer" onClick={() => openProduct(product)}>
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Discount Badge */}
        <div className="absolute top-3.5 left-3.5 bg-[#B83C2A] text-white text-[12px] font-extrabold px-3.5 py-1 rounded-full font-condensed tracking-wider shadow-md">
          {product.badge}
        </div>

        {/* Action Overlay */}
        <div className="absolute top-3.5 right-3.5 flex flex-col gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            aria-label="Ajouter aux favoris"
            className={`w-9 h-9 rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer ${
              favorite
                ? 'bg-[#B83C2A] text-white'
                : 'bg-black/30 text-white hover:bg-[#B83C2A]'
            }`}
          >
            <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              openProduct(product);
            }}
            aria-label="Aperçu de la pièce"
            className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white hover:bg-[#B83C2A] flex items-center justify-center transition-all cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Edition Label on hover */}
        {product.editionBadge && (
          <div className="absolute bottom-2 left-3 text-[10px] uppercase font-condensed tracking-widest text-white/90 bg-black/50 backdrop-blur-xs px-2.5 py-0.5 rounded">
            {product.editionBadge}
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[11px] tracking-[2px] text-[#B83C2A] uppercase font-bold font-condensed">
            {product.category}
          </div>

          <h3
            onClick={() => openProduct(product)}
            className="font-serif-cormorant text-[21px] font-semibold text-[#3F2A1C] mt-1.5 mb-1 cursor-pointer hover:text-[#B83C2A] transition-colors leading-snug line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 text-xs text-[#C8A95F] mb-2 font-medium">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-[#C8A95F] text-[#C8A95F]'
                      : 'text-[#DDD4C2]'
                  }`}
                />
              ))}
            </div>
            <span className="text-[#9A8570] font-sans-dm text-[11px]">
              {product.rating} ({product.reviews} avis)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2.5 my-3">
            <span className="text-[23px] font-bold text-[#8A2A1C] font-serif-cormorant leading-none">
              {formatPrice(product.price)}
            </span>
            <span className="text-[13px] text-[#9A8570] line-through font-sans-dm">
              {formatPrice(product.oldPrice)}
            </span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          id={`add-to-cart-${product.id}`}
          onClick={() => addToCart(product, 1)}
          className="w-full bg-[#3F2A1C] hover:bg-[#B83C2A] text-white font-semibold text-[13px] py-2.5 px-4 rounded-full transition-all duration-200 flex items-center justify-center gap-2 tracking-wide active:scale-98 cursor-pointer shadow-sm mt-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Ajouter au panier</span>
        </button>
      </div>
    </motion.div>
  );
};

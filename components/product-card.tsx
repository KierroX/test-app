'use client';

import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Product, useStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [isHovered, setIsHovered] = useState(false);
  
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize);
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="fabric-card group overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-64 sm:h-72 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Overlay Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </motion.button>
        </motion.div>

        {/* Wishlist Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 p-2.5 glass rounded-full shadow-lg z-10"
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              inWishlist
                ? 'fill-primary-500 text-primary-500 animate-heart-beat'
                : 'text-gray-600 dark:text-gray-300'
            }`}
          />
        </motion.button>

        {/* Stock Badge */}
        {!product.inStock && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
            Out of Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-1">
          {product.category.replace('-', ' ')}
        </p>

        {/* Title */}
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-gray-300 dark:text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Color Selection */}
        <div className="mb-3">
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Color: <span className="font-normal">{selectedColor}</span>
          </p>
          <div className="flex gap-2 flex-wrap">
            {product.colors.slice(0, 4).map((color) => (
              <motion.button
                key={color}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedColor(color)}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  selectedColor === color
                    ? 'border-primary-500 shadow-lg scale-110'
                    : 'border-gray-300 dark:border-gray-600'
                }`}
                style={{
                  background: `linear-gradient(135deg, ${getColorGradient(color)})`,
                }}
                aria-label={`Select ${color} color`}
              />
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Size: <span className="font-normal">{selectedSize}</span>
          </p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.slice(0, 5).map((size) => (
              <motion.button
                key={size}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  selectedSize === size
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
                aria-label={`Select size ${size}`}
              >
                {size}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gradient">
            ₹{product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// Helper function for color gradients
function getColorGradient(colorName: string): string {
  const colorMap: Record<string, string> = {
    Rose: '#ff6b9d, #c44569',
    'Sky Blue': '#4facfe, #00f2fe',
    'Mint Green': '#43e97b, #38f9d7',
    Lavender: '#b6a1cf, #c44569',
    Coral: '#ff9a76, #ff7eb3',
    Turquoise: '#00d2ff, #3a7bd5',
    Gold: '#d8b4fe, #c084fc',
    Purple: '#a8c0ff, #3f2b96',
    Sunset: '#ff6b6b, #ff9a9e',
    Ocean: '#00c9ff, #92fe9d',
    Garden: '#56ab2f, #a8e063',
    Desert: '#ff9a76, #fecfef',
    Rainbow: '#ee0979, #ff6a00',
    'Pastel Rainbow': '#ffecd2, #fcb69f',
    Neon: '#00f260, #0575e6',
    Blush: '#ff9a9e, #fecfef',
    Sage: '#a1c4fd, #c2e9fb',
    Navy: '#2e3192, #1bffff',
    Cream: '#ffecd2, #fcb69f',
    Pink: '#ff9a9e, #fad0c4',
    Mint: '#a1ffce, #faffd1',
    Lilac: '#d299c2, #fef9d7',
    Peach: '#ff9a9e, #fecfef',
    Natural: '#e0c3fc, #8ec5fc',
    Teal: '#0ba360, #3cba92',
    Mustard: '#d8b4fe, #c084fc',
    White: '#ffffff, #f7f7f7',
    Terracotta: '#eb3349, #f45c43',
    Red: '#ee0979, #ff6a00',
    Olive: '#56ab2f, #a8e063',
    Denim: '#2193b0, #6dd5ed',
    Burgundy: '#8e0e00, #1f1c18',
    Emerald: '#11998e, #38ef7d',
    Champagne: '#e0c3fc, #d8b4fe',
    Pastels: '#ffecd2, #fcb69f',
    Brights: '#ff0099, #493240',
    Neutrals: '#bdc3c7, #2c3e50',
  };

  return colorMap[colorName] || '#667eea, #764ba2';
}

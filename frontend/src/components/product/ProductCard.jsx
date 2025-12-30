import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { cn, formatPrice, calculateDiscount } from '../../utils';
import { useCart } from '../../contexts/CartContext';
import Button from './Button';
import Rating from './Rating';

const ProductCard = ({
  product,
  onToggleWishlist,
  onQuickView,
  isWishlisted = false,
  className,
  ...props
}) => {
  const { addToCart, openCart } = useCart();
  const discount = product.discountedPrice 
    ? calculateDiscount(product.price, product.discountedPrice)
    : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    try {
      // For products with sizes, use default first size
      const selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : null;
      const selectedColor = product.colors && product.colors.length > 0 ? product.colors[0] : null;
      
      addToCart(product, {
        quantity: 1,
        selectedSize,
        selectedColor
      });
      
      // Show success message (you could use a toast notification here)
      alert(`${product.name} added to cart!`);
      openCart();
    } catch (error) {
      alert(error.message || 'Failed to add to cart');
    }
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    onToggleWishlist?.(product);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    onQuickView?.(product);
  };

  return (
    <motion.div
      className={cn(
        'group relative bg-white dark:bg-secondary-900 rounded-xl shadow-soft overflow-hidden hover-elevate cursor-pointer',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      {...props}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-secondary-100 dark:bg-secondary-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-semibold">
            -{discount}%
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-2 right-2 p-2 bg-white/80 dark:bg-black/80 rounded-full shadow-md hover:bg-white dark:hover:bg-black transition-colors"
        >
          <Heart
            className={cn(
              'w-4 h-4 transition-colors',
              isWishlisted
                ? 'fill-red-500 text-red-500'
                : 'text-secondary-600 dark:text-secondary-400'
            )}
          />
        </button>

        {/* Quick View Button */}
        <button
          onClick={handleQuickView}
          className="absolute bottom-2 right-2 p-2 bg-white/80 dark:bg-black/80 rounded-full shadow-md hover:bg-white dark:hover:bg-black transition-colors opacity-0 group-hover:opacity-100"
        >
          <Eye className="w-4 h-4 text-secondary-600 dark:text-secondary-400" />
        </button>

        {/* Add to Cart Button */}
        <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity w-full px-2">
          <Button
            size="sm"
            onClick={handleAddToCart}
            className="w-full bg-white dark:bg-black text-secondary-900 dark:text-white hover:bg-secondary-100 dark:hover:bg-secondary-800 text-xs sm:text-sm px-2 py-1.5 sm:px-3 sm:py-2"
          >
            <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
            <span className="hidden sm:inline">Add</span>
            <span className="sm:hidden">+</span>
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Category */}
        <div className="text-xs text-secondary-500 dark:text-secondary-400 uppercase tracking-wide mb-1">
          {product.category}
        </div>

        {/* Product Name */}
        <h3 className="font-medium text-secondary-900 dark:text-white mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <Rating value={product.rating} size="sm" readonly />
          <span className="text-xs text-secondary-500 dark:text-secondary-400">
            ({product.reviews || 0})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-secondary-900 dark:text-white">
            {formatPrice(product.discountedPrice || product.price)}
          </span>
          {product.discountedPrice && (
            <span className="text-sm text-secondary-500 dark:text-secondary-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="mt-2 text-xs text-yellow-600 dark:text-yellow-400">
            Only {product.stock} left in stock
          </div>
        )}
        {product.stock === 0 && (
          <div className="mt-2 text-xs text-red-600 dark:text-red-400">
            Out of stock
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;

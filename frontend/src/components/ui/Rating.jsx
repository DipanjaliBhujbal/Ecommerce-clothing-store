import React from 'react';
import { motion } from 'framer-motion';
import { Star, StarHalf } from 'lucide-react';
import { cn } from '../../utils';

const Rating = ({
  value,
  max = 5,
  size = 'sm',
  readonly = false,
  onChange,
  className,
  ...props
}) => {
  const sizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
  };

  const renderStar = (index) => {
    const starValue = index + 1;
    const isHalfStar = value >= index && value < index + 1 && value % 1 !== 0;
    const isFullStar = value >= starValue;
    const isEmptyStar = value < index;

    if (isHalfStar) {
      return (
        <div key={index} className="relative">
          <Star
            className={cn(
              sizes[size],
              'text-secondary-300 dark:text-secondary-600',
              readonly ? 'cursor-default' : 'cursor-pointer'
            )}
            fill="currentColor"
            {...(!readonly && { onClick: () => onChange?.(starValue) })}
          />
          <StarHalf
            className={cn(
              sizes[size],
              'absolute top-0 left-0 text-yellow-400',
              readonly ? 'cursor-default' : 'cursor-pointer'
            )}
            fill="currentColor"
            {...(!readonly && { onClick: () => onChange?.(starValue) })}
          />
        </div>
      );
    }

    return (
      <Star
        key={index}
        className={cn(
          sizes[size],
          isFullStar
            ? 'text-yellow-400'
            : isEmptyStar
            ? 'text-secondary-300 dark:text-secondary-600'
            : 'text-yellow-400',
          readonly ? 'cursor-default' : 'cursor-pointer transition-colors hover:text-yellow-400'
        )}
        fill={isFullStar ? 'currentColor' : 'none'}
        {...(!readonly && { onClick: () => onChange?.(starValue) })}
      />
    );
  };

  return (
    <motion.div
      className={cn('flex items-center gap-1', className)}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {Array.from({ length: max }, (_, index) => renderStar(index))}
      {value > 0 && (
        <span className="ml-2 text-sm text-secondary-600 dark:text-secondary-400">
          {value.toFixed(1)}
        </span>
      )}
    </motion.div>
  );
};

export default Rating;

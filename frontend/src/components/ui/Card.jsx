import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';

const Card = React.forwardRef(({
  children,
  className,
  glass = false,
  hover = false,
  padding = 'md',
  ...props
}, ref) => {
  const baseClasses = 'rounded-xl shadow-soft';
  
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  const classes = cn(
    baseClasses,
    paddingClasses[padding],
    glass && 'glass bg-white/80 dark:bg-black/20',
    hover && 'hover-elevate cursor-pointer',
    className
  );

  return (
    <motion.div
      ref={ref}
      className={classes}
      whileHover={hover ? { y: -4 } : {}}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  );
});

Card.displayName = 'Card';

export const CardHeader = ({ className, children, ...props }) => {
  return (
    <div
      className={cn('flex flex-col space-y-1.5 p-6', className)}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardTitle = ({ className, children, ...props }) => {
  return (
    <h3
      className={cn('text-2xl font-semibold leading-none tracking-tight', className)}
      {...props}
    >
      {children}
    </h3>
  );
};

export const CardDescription = ({ className, children, ...props }) => {
  return (
    <p
      className={cn('text-sm text-secondary-600 dark:text-secondary-400', className)}
      {...props}
    >
      {children}
    </p>
  );
};

export const CardContent = ({ className, children, ...props }) => {
  return (
    <div
      className={cn('p-6 pt-0', className)}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardFooter = ({ className, children, ...props }) => {
  return (
    <div
      className={cn('flex items-center p-6 pt-0', className)}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

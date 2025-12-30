import { motion } from 'framer-motion'
import { cn } from '../utils'

export const Badge = ({ 
  children,
  variant = 'default',
  size = 'md',
  className,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-full'
  
  const variants = {
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    primary: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
    success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    outline: 'border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300'
  }
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
    lg: 'px-3 py-1 text-base'
  }

  return (
    <span className={cn(baseClasses, variants[variant], sizes[size], className)} {...props}>
      {children}
    </span>
  )
}

export const Skeleton = ({ 
  className,
  variant = 'default',
  ...props 
}) => {
  const variants = {
    default: 'h-4 w-full',
    text: 'h-4 w-full',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
    card: 'h-32 w-full'
  }

  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-gray-200 dark:bg-gray-700',
        variants[variant],
        className
      )}
      {...props}
    >
      <div className="h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
    </div>
  )
}

export const Spinner = ({ 
  size = 'md',
  className,
  ...props 
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  }

  return (
    <div
      className={cn(
        'animate-spin rounded-full border-2 border-gray-300 border-t-indigo-600',
        sizes[size],
        className
      )}
      {...props}
    />
  )
}

export const Separator = ({ 
  orientation = 'horizontal',
  className,
  ...props 
}) => {
  const baseClasses = 'border-gray-200 dark:border-gray-700'
  const orientationClasses = orientation === 'horizontal' ? 'border-t' : 'border-l'

  return (
    <div className={cn(baseClasses, orientationClasses, className)} {...props} />
  )
}

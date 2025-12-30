import React from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../../contexts/ThemeContext'
import { cn } from '../../utils/cn'

export const GlassCard = ({ 
  children, 
  className = '', 
  hover = false,
  ...props 
}) => {
  const { colors } = useTheme()
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -4, scale: 1.02 } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        'backdrop-blur-xl rounded-2xl border shadow-lg',
        'bg-white/80 dark:bg-black/40',
        'border-white/20 dark:border-white/10',
        hover && 'hover:shadow-xl',
        className
      )}
      style={{
        backgroundColor: colors.glass,
        borderColor: colors.glassBorder,
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export const GradientButton = ({ 
  children, 
  className = '', 
  variant = 'primary',
  size = 'md',
  loading = false,
  icon: Icon,
  ...props 
}) => {
  const { colors } = useTheme()
  
  const baseClasses = 'relative overflow-hidden font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2'
  
  const variants = {
    primary: 'text-white shadow-lg hover:shadow-xl transform hover:scale-105',
    secondary: 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700',
    outline: 'border-2 border-purple-500 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }
  
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      disabled={loading}
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        loading && 'opacity-70 cursor-not-allowed',
        className
      )}
      style={variant === 'primary' ? { background: colors.primary.gradient } : {}}
      {...props}
    >
      {loading && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
        />
      )}
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </motion.button>
  )
}

export const SkeletonLoader = ({ 
  className = '', 
  lines = 1,
  height = 'h-4'
}) => {
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <motion.div
          key={i}
          className={cn('bg-gray-200 dark:bg-gray-700 rounded', height)}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  )
}

export const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme()
  
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className={cn(
        'p-2 rounded-xl backdrop-blur-sm border transition-all duration-300',
        'bg-white/20 dark:bg-black/20',
        'border-white/20 dark:border-white/10',
        'hover:bg-white/30 dark:hover:bg-black/30',
        className
      )}
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <span className="text-yellow-400">☀️</span>
        ) : (
          <span className="text-purple-600">🌙</span>
        )}
      </motion.div>
    </motion.button>
  )
}

export const FloatingLabelInput = ({ 
  label, 
  value, 
  onChange, 
  type = 'text',
  error,
  className = '',
  ...props 
}) => {
  const [focused, setFocused] = React.useState(false)
  const [hasValue, setHasValue] = React.useState(false)
  
  React.useEffect(() => {
    setHasValue(value && value.length > 0)
  }, [value])
  
  return (
    <div className={cn('relative', className)}>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          'w-full px-4 py-3 border-2 rounded-xl bg-white/50 dark:bg-black/30 backdrop-blur-sm',
          'focus:outline-none focus:ring-2 focus:ring-purple-500/50',
          'transition-all duration-200',
          error && 'border-red-500 focus:ring-red-500/50',
          'text-gray-900 dark:text-white placeholder-transparent'
        )}
        placeholder={label}
        {...props}
      />
      <label
        className={cn(
          'absolute left-4 transition-all duration-200 pointer-events-none',
          'bg-white dark:bg-gray-900 px-1',
          focused || hasValue
            ? '-top-2.5 text-xs text-purple-600 dark:text-purple-400'
            : 'top-3 text-gray-500 dark:text-gray-400',
          error && 'text-red-500'
        )}
      >
        {label}
      </label>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-sm text-red-500"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

import { motion } from 'framer-motion'
import { cn } from '../utils'

export const Input = ({ 
  label,
  error,
  helper,
  icon,
  floating = false,
  className,
  ...props 
}) => {
  const [focused, setFocused] = React.useState(false)
  const [hasValue, setHasValue] = React.useState(false)

  const handleFocus = () => setFocused(true)
  const handleBlur = () => setFocused(false)
  const handleChange = (e) => {
    setHasValue(e.target.value.length > 0)
    props.onChange?.(e)
  }

  const baseClasses = 'w-full px-4 py-3 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
  const stateClasses = error 
    ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500'
    : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500 focus:ring-indigo-500'

  return (
    <div className="relative">
      {floating ? (
        <div className="relative">
          <input
            className={cn(
              baseClasses,
              stateClasses,
              'pt-6',
              icon && 'pl-12',
              className
            )}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            {...props}
          />
          <label
            className={cn(
              'absolute left-4 transition-all duration-200 pointer-events-none',
              icon && 'left-12',
              focused || hasValue
                ? '-top-2 left-3 text-xs bg-white dark:bg-gray-800 px-1 text-indigo-600 dark:text-indigo-400'
                : 'top-3.5 text-gray-500 dark:text-gray-400'
            )}
          >
            {label}
          </label>
          {icon && (
            <div className="absolute left-4 top-3.5 text-gray-400">
              {icon}
            </div>
          )}
        </div>
      ) : (
        <div>
          {label && (
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {label}
            </label>
          )}
          <div className="relative">
            <input
              className={cn(
                baseClasses,
                stateClasses,
                icon && 'pl-12',
                className
              )}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
              {...props}
            />
            {icon && (
              <div className="absolute left-4 top-3.5 text-gray-400">
                {icon}
              </div>
            )}
          </div>
        </div>
      )}
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-sm text-red-600"
        >
          {error}
        </motion.p>
      )}
      
      {helper && !error && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {helper}
        </p>
      )}
    </div>
  )
}

export const Textarea = ({ 
  label,
  error,
  helper,
  rows = 4,
  className,
  ...props 
}) => {
  const baseClasses = 'w-full px-4 py-3 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 resize-none'
  const stateClasses = error 
    ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500'
    : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500 focus:ring-indigo-500'

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}
      <textarea
        className={cn(baseClasses, stateClasses, className)}
        rows={rows}
        {...props}
      />
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-sm text-red-600"
        >
          {error}
        </motion.p>
      )}
      
      {helper && !error && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {helper}
        </p>
      )}
    </div>
  )
}

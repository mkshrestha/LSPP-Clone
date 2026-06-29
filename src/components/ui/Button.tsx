import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'green' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  as?: 'button' | 'a'
  href?: string
  children: React.ReactNode
}

const variantClasses = {
  primary: 'bg-secondary-container hover:bg-secondary text-on-primary-fixed hover:text-on-secondary ambient-shadow',
  green: 'bg-primary hover:bg-primary-container text-on-primary shadow-sm hover:shadow',
  outline: 'border-2 border-primary text-primary hover:bg-soft-gray',
  ghost: 'text-primary hover:bg-brand-green-light',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  as = 'button',
  href,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const base = 'font-semibold rounded-lg transition-all duration-200 inline-flex items-center gap-2 cursor-pointer'
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (as === 'a') {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

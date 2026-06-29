interface BadgeProps {
  children: React.ReactNode
  variant?: 'green' | 'dark' | 'outline'
  className?: string
}

export default function Badge({ children, variant = 'green', className = '' }: BadgeProps) {
  const variants = {
    green: 'bg-brand-green-light text-brand-green-dark',
    dark: 'bg-brand-dark text-white',
    outline: 'border border-brand-gray-border text-brand-gray',
  }

  return (
    <span
      className={`inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

const variants = {
  primary: 'bg-ink text-white hover:bg-brand',
  brand: 'bg-brand text-white hover:bg-brand-dark',
  outline: 'border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-ink hover:bg-cream',
  outlineLight: 'border border-white/30 text-white hover:border-white hover:bg-white hover:text-ink',
}

const sizes = {
  md: 'h-12 px-6 text-[15px]',
  sm: 'h-10 px-4 text-sm',
}

// Renders a router Link (`to`), an anchor (`href`) or a button, with consistent styling.
export default function Button({ to, href, variant = 'primary', size = 'md', icon = 'arrowRight', className = '', children, ...rest }) {
  const classes = `group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors duration-300 ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}

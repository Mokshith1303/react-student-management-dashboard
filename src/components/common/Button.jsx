import { Link } from 'react-router-dom'

function Button({ children, to, type = 'button', variant = 'primary', onClick, disabled }) {
  const className = `button button--${variant}`

  if (to) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    )
  }

  return (
    <button className={className} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

export default Button

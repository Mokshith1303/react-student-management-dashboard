import { NavLink } from 'react-router-dom'

function Navbar({ open, onToggle }) {
  const links = [
    ['/', 'Home'],
    ['/dashboard', 'Dashboard'],
    ['/students', 'Students'],
    ['/students/add', 'Add Student'],
    ['/about', 'About'],
  ]

  return (
    <nav className="navbar" aria-label="Primary navigation">
      <NavLink className="brand" to="/" onClick={onToggle}>
        <span className="brand__mark">S</span>
        <span>Student Hub</span>
      </NavLink>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={onToggle}
      >
        <span></span><span></span><span></span>
      </button>
      <div className={`nav-links ${open ? 'nav-links--open' : ''}`}>
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onToggle}
            className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default Navbar

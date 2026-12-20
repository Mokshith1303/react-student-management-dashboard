import { useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <Navbar open={menuOpen} onToggle={() => setMenuOpen((value) => !value)} />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout

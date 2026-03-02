import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Link, NavLink, useLocation } from "react-router-dom"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact" },
  ]

  const handleClose = () => setIsOpen(false)

  return (
    <nav className="fixed w-full z-50 bg-[var(--color-cream)]/90 backdrop-blur-md border-b border-[var(--color-primary)]/30">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-semibold tracking-wide text-[var(--color-dark)]"
        >
          Paw<span className="text-[var(--color-accent)] font-bold">lish</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium text-[var(--color-dark)]/80">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `transition duration-300 hover:text-[var(--color-accent)] ${
                  isActive ? "text-[var(--color-accent)] font-semibold" : ""
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="bg-[var(--color-accent)] text-white px-6 py-2.5 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
              Book Now
            </button>
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-[var(--color-dark)]">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[var(--color-cream)] px-6 pb-6 space-y-4 shadow-md">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleClose}
              className={({ isActive }) =>
                `block transition ${
                  isActive
                    ? "text-[var(--color-accent)] font-semibold"
                    : "text-[var(--color-dark)] hover:text-[var(--color-accent)]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <Link to="/contact" onClick={handleClose}>
            <button className="w-full bg-[var(--color-accent)] text-white py-2.5 rounded-full mt-4 shadow-md">
              Book Now
            </button>
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
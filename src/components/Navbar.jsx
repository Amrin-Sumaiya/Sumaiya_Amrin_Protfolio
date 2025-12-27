import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [open, setOpen] = useState(false)

  const links = [
    'Home',
    'About',
    'Skills',
    'Projects',
    'Experience',
    'Contact',
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-green-100/80 backdrop-blur-md shadow-lg">
      <div className=" max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo - Top Left */}
        <a href="#" className="text-2xl md:text-3xl font-bold text-green-900 flex items-center gap-2">
          Sumaiya
          <span className="text-yellow-900">Amrin</span>
          <div className="w-2.5 h-2.5 bg-yellow-900 rounded-full"></div>
        </a>

        {/* Desktop Nav - Top Right */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="
                px-6 py-2
                rounded-full
                text-sm font-medium text-green-900
                bg-green-900/10
                backdrop-blur-md border-green-800 
                shadow-inner
                hover:bg-green-900 hover:text-green-100
                transition-all duration-300
                whitespace-nowrap"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-green-900"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="
                px-4 py-2
                rounded-full
                text-sm font-medium text-green-900
                bg-green-900/10
                shadow-inner
                hover:bg-green-900 hover:text-green-100
                transition-all duration-300
              "
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}  

export default Navbar

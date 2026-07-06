'use client'

import Link from 'next/link'
import React, { useState } from 'react'

const NavBar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-gray-400 text-white sticky top-0 z-50 shadow-md">
      <div className="flex items-center justify-between px-6 py-4">

        {/* Logo / Brand */}
        <div className="text-lg font-semibold tracking-wide">
          Mandke Art Arena
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li>
            <Link href="/" className="hover:text-gray-200 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-gray-200 transition">
              About Us
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-gray-200 transition">
              Contact Us
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5"
          aria-label="Toggle Menu"
        >
          <span className={`h-0.5 w-6 bg-white transition ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`h-0.5 w-6 bg-white transition ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 bg-white transition ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-gray-500 ${
          open ? 'max-h-60 py-3' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col px-6 gap-3">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="py-2 px-3 rounded hover:bg-gray-600 transition"
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={() => setOpen(false)}
            className="py-2 px-3 rounded hover:bg-gray-600 transition"
          >
            About Us
          </Link>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="py-2 px-3 rounded hover:bg-gray-600 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
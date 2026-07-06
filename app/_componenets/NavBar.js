import Link from 'next/link'
import React from 'react'

const NavBar = () => {
  return (
    <nav className="bg-gray-400 text-white p-6 flex justify-between items-center ">
      Mandke Art Arena
      <ul className="flex space-x-6">
        <li>
          <Link href="/" className="hover:text-gray-300">
            Home
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-gray-300">
            About us
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-gray-300">
            Contact us
          </Link>
        </li>   
      </ul>

    </nav>
  )
}

export default NavBar

import { Link, NavLink } from 'react-router-dom';
import {
  FaLeaf,
  FaGlobeAsia,
  FaUsers,
  FaBars,
  FaTimes,
  FaHome,
  FaEnvelope as FaContact
} from 'react-icons/fa'
import { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)

  const navigationItems = [
    { name: 'Home', path: '/', icon: FaHome },
    { name: 'Importers', path: '/importers', icon: FaUsers },
    { name: 'Exporters', path: '/exporters', icon: FaGlobeAsia },
    { name: 'Contact', path: '/contact', icon: FaContact }
  ]

  return (
    <nav className="bg-base-100 shadow-md sticky top-0 z-50">

      <div className="navbar px-4 md:px-8">

        {/* Logo + Mobile Menu Button */}
        <div className="navbar-start">
          <button
            className="btn btn-ghost lg:hidden"
            onClick={toggleMenu}
          >
            {menuOpen ? <FaTimes size={22}/> : <FaBars size={22}/>}
          </button>

          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-green-700 ml-2">
            <FaLeaf className="text-2xl" />
            <span>Triago</span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-base">
            {navigationItems.map((item,index)=>(
              <li key={index}>
                <NavLink
                  to={item.path}
                  className={({isActive}) =>
                    `flex items-center gap-2 px-3 ${
                      isActive
                      ? "text-green-600 font-semibold"
                      : "hover:text-green-700"
                    }`
                  }
                >
                  <item.icon/>
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Button */}
        <div className="navbar-end">
          <Link
            to="/contact"
            className="btn btn-sm bg-green-600 text-white hover:bg-green-700 border-none"
          >
            Get Quote
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-base-100 shadow-md border-t">
          <ul className="flex flex-col px-4 py-4 gap-2">
            {navigationItems.map((item,index)=>(
              <NavLink
                key={index}
                to={item.path}
                onClick={()=>setMenuOpen(false)}
                className={({isActive}) =>
                  `flex items-center gap-3 py-3 px-2 rounded-md ${
                    isActive
                    ? "bg-green-100 text-green-700"
                    : "hover:bg-gray-100"
                  }`
                }
              >
                <item.icon/>
                {item.name}
              </NavLink>
            ))}
          </ul>
        </div>
      )}

    </nav>
  )
}

export default Navbar
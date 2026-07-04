import { NavLink } from "react-router-dom";

const navItems = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Services",
    path: "/services",
  },
  {
    name: "Gallery",
    path: "/gallery",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-6">
        <div className="h-20 flex justify-between items-center">

          {/* Logo */}

          <NavLink
            to="/"
            className="text-2xl font-bold text-stone-800"
          >
            Sarang Multi Services
          </NavLink>

          {/* Navigation */}

          <nav>
            <ul className="flex gap-8">

              {navItems.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `font-medium transition ${
                        isActive
                          ? "text-stone-900"
                          : "text-gray-600 hover:text-stone-900"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}

            </ul>
          </nav>

        </div>
      </div>
    </header>
  );
}
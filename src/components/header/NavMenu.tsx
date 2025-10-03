import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function NavMenu() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <>
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 py-3">
        <a href="/" className="flex items-center">
          <img src="/logo.jpg" alt="Logo firmy" className="h-12" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center">
          <ul className="flex gap-6 items-center font-medium">
            {/* Služby: group + focus-within */}
            <li className="relative group">
              <button
                className="flex items-center gap-1 px-2 py-1 hover:text-blue-600 dark:hover:text-blue-400 transition"
                aria-haspopup="true"
              >
                Služby <ChevronDown size={16} />
              </button>

              {/* Submenu: zpočátku skryté, při group-hover nebo focus-within zobrazit.
                  - pointer-events-none když hidden (zabrání náhodným klikům)
                  - translate-y-1 pro jemný pohyb
                  - žádné velké mt-*, aby mezi tlačítkem a submenu nebyla mezera */}
              <ul
                className={
                  "absolute left-0 top-full mt-0 w-64 bg-white dark:bg-gray-800 shadow-lg rounded-lg " +
                  "opacity-0 translate-y-1 pointer-events-none " +
                  "group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto " +
                  "focus-within:opacity-100 focus-within:translate-y-0 focus-within:pointer-events-auto " +
                  "transition-all duration-150 z-50"
                }
              >
                <li>
                  <a
                    href="/services/pdr"
                    className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Oprava karoserie bez lakování (PDR)
                  </a>
                </li>
                <li>
                  <a
                    href="/services/pdr-kroupy"
                    className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Opravy po kroupách a krupobití (PDR)
                  </a>
                </li>
                <li>
                  <a
                    href="/services/pojistka"
                    className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Vyřízení pojistné události ZDARMA
                  </a>
                </li>
              </ul>
            </li>

            {/* Ostatní položky */}
            <li><a href="/services/liquidation-centers" className="hover:text-blue-600 dark:hover:text-blue-400">Likvidační centra</a></li>
            <li><a href="/services/price-list" className="hover:text-blue-600 dark:hover:text-blue-400">Ceník</a></li>
            <li><a href="/services/tire-service" className="hover:text-blue-600 dark:hover:text-blue-400">Pneuservis</a></li>
            <li><a href="/gallery" className="hover:text-blue-600 dark:hover:text-blue-400">Fotogalerie</a></li>
            <li><a href="/reviews" className="hover:text-blue-600 dark:hover:text-blue-400">Recenze</a></li>
            <li><a href="/about" className="hover:text-blue-600 dark:hover:text-blue-400">Společnost</a></li>
            <li><a href="/poptavka" className="hover:text-blue-600 dark:hover:text-blue-400">Poptávkový formulář</a></li>
            <li><a href="/kontakt" className="hover:text-blue-600 dark:hover:text-blue-400">Kontakt</a></li>
          </ul>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((s) => !s)}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu (state controlled) */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800">
          <ul className="flex flex-col p-4 gap-2 font-medium">
            <li>
              <button
                onClick={() => setServicesOpen((s) => !s)}
                className="flex justify-between items-center w-full px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                aria-expanded={servicesOpen}
              >
                Služby <ChevronDown size={16} className={`${servicesOpen ? "rotate-180" : ""} transition-transform`} />
              </button>
              {servicesOpen && (
                <ul className="ml-4 mt-1 flex flex-col gap-1">
                  <li><a href="/services/pdr" className="block px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Oprava karoserie bez lakování (PDR)</a></li>
                  <li><a href="/services/pdr-kroupy" className="block px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Opravy po kroupách a krupobití (PDR)</a></li>
                  <li><a href="/services/pojistka" className="block px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Vyřízení pojistné události ZDARMA</a></li>
                </ul>
              )}
            </li>

            <li><a href="/services/liquidation-centers" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Likvidační centra</a></li>
            <li><a href="/services/price-list" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Ceník</a></li>
            <li><a href="/services/tire-service" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Pneuservis</a></li>
            <li><a href="/gallery" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Fotogalerie</a></li>
            <li><a href="/reviews" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Recenze</a></li>
            <li><a href="/about" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Společnost</a></li>
            <li><a href="/poptavka" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Poptávkový formulář</a></li>
            <li><a href="/kontakt" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">Kontakt</a></li>
          </ul>
        </div>
      )}
    </>
  );
}

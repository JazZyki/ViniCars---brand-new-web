import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function NavMenu() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  return (
    <div className="flex items-center justify-between mt-8 w-[80vw] pb-4 m-auto">
      <a href="/" className="flex items-center">
        <img src="/logo.png" alt="Logo firmy" className="h-12" />
      </a>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center font-roboto uppercase text-secondary">
        <ul className="flex gap-6 items-center font-bold">
          {/* === Služby === */}
          <li
            className="relative"
            onMouseEnter={() => setDesktopServicesOpen(true)}
            onMouseLeave={() => setDesktopServicesOpen(false)}
          >
            <button
              className="flex items-center gap-1 py-1 uppercase hover:text-accent transition-all"
              aria-haspopup="true"
            >
              Služby <ChevronDown size={16} className={`transition-transform ${desktopServicesOpen ? "rotate-180" : ""}`} />
            </button>

            {desktopServicesOpen && (
              <ul
                className="flex flex-col gap-4 absolute left-0 top-full mt-0 w-80 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 z-50"
              >
                <li>
                  <a className="group text-secondary transition-all duration-300 ease-in-out" href="/services/pdr">
                    <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                      Oprava karoserie bez lakování (PDR)
                    </span>
                  </a>
                </li>
                <li>
                  <a className="group text-secondary transition-all duration-300 ease-in-out" href="/services/prd-kroupy">
                    <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                      Opravy po kroupách a krupobití (PDR)
                    </span>
                  </a>
                </li>
                <li>
                  <a className="group text-secondary transition-all duration-300 ease-in-out" href="/services/pojistka">
                    <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                      Vyřízení pojistné události ZDARMA
                    </span>
                  </a>
                </li>
              </ul>
            )}
          </li>

          {/* Ostatní položky */}
          <li>
            <a className="group text-secondary transition-all duration-300 ease-in-out" href="/liquidation-centers">
              <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                Likvidační centra
              </span>
            </a>
          </li>
          <li>
            <a className="group text-secondary transition-all duration-300 ease-in-out" href="/price-list">
              <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                Ceník
              </span>
            </a>
          </li>
          <li>
            <a className="group text-secondary transition-all duration-300 ease-in-out" href="/pneuservis">
              <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                Pneuservis
              </span>
            </a>
          </li>
          <li>
            <a className="group text-secondary transition-all duration-300 ease-in-out" href="/fotogalery">
              <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                Fotogalerie
              </span>
            </a>
          </li>
          <li>
            <a className="group text-secondary transition-all duration-300 ease-in-out" href="/about-company">
              <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                Společnost
              </span>
            </a>
          </li>
          <li>
            <a className="group text-secondary transition-all duration-300 ease-in-out" href="/inquiry-form">
              <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                Poptávkový formulář
              </span>
            </a>
          </li>
          <li>
            <a className="group text-secondary transition-all duration-300 ease-in-out" href="/contact">
              <span className="pb-2 bg-left-bottom bg-gradient-to-r from-primary to-secondary bg-[length:0%_3px] bg-no-repeat group-hover:bg-[length:100%_3px] transition-all duration-500 ease-out">
                Kontakt
              </span>
            </a>
          </li>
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
    </div>
  );
}

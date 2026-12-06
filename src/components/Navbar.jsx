import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Code2, Sun, Moon, Menu, X } from "lucide-react"
import { useTheme } from "../context/ThemeContext"

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "Skills", id: "skills" },
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
]

const iconButtonClass = (isDarkMode) =>
  `p-2 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-blue-500 ${
    isDarkMode
      ? "text-gray-400 hover:text-white hover:bg-gray-800"
      : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
  }`

const ThemeToggle = ({ isDarkMode, onToggle }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onToggle}
    aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    aria-pressed={isDarkMode}
    className={iconButtonClass(isDarkMode)}
  >
    {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
  </motion.button>
)

const Navbar = () => {
  const { isDarkMode, setTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState("home")
  const [scrolled, setScrolled] = useState(false)

  const toggleTheme = () => setTheme(isDarkMode ? "light" : "dark")

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  // Highlight the section currently in view and add a shadow after scrolling
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = NAV_ITEMS[0].id
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= marker) current = id
      }
      setActiveId(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const linkClass = (id) =>
    `text-sm uppercase tracking-wider transition-colors ${
      activeId === id
        ? "text-blue-500"
        : isDarkMode
          ? "text-gray-400 hover:text-white"
          : "text-gray-600 hover:text-gray-900"
    }`

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b px-6 py-4 backdrop-blur-md transition-shadow ${
        isDarkMode
          ? "border-gray-800 bg-gray-950/80"
          : "border-gray-200 bg-gray-50/80"
      } ${scrolled ? "shadow-lg shadow-black/5" : ""}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <button
          onClick={() => scrollToSection("home")}
          aria-label="Ibrahem Mohammad, back to top"
          className="flex items-center gap-2"
        >
          <Code2 size={24} className="text-blue-500" />
          <span
            className={`text-lg ${isDarkMode ? "text-gray-200" : "text-gray-800"}`}
          >
            Ibrahem Mohammad
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden items-center space-x-8 md:flex">
          {NAV_ITEMS.map(({ label, id }) => (
            <motion.button
              key={id}
              whileHover={{ y: -2 }}
              onClick={() => scrollToSection(id)}
              aria-current={activeId === id ? "true" : undefined}
              className={linkClass(id)}
            >
              {label}
            </motion.button>
          ))}
          <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center space-x-2 md:hidden">
          <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className={iconButtonClass(isDarkMode)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            id="mobile-navigation"
            className={`mt-4 rounded-lg border p-4 md:hidden ${
              isDarkMode
                ? "border-gray-800 bg-gray-900"
                : "border-gray-200 bg-white"
            }`}
          >
            {NAV_ITEMS.map(({ label, id }) => (
              <motion.button
                key={id}
                whileHover={{ x: 5 }}
                onClick={() => scrollToSection(id)}
                className={`block w-full py-2 text-left ${linkClass(id)}`}
              >
                {label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar

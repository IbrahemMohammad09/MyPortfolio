import { motion } from "framer-motion"
import { ArrowUp, Code2, Mail } from "lucide-react"
import { SOCIAL_LINKS } from "../../utils/data"
import { containerVariants, itemVariants } from "../../utils/helper"

const EMAIL = "ibrahem.a.mohamad@gmail.com"

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "Skills", id: "skills" },
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
]

const CONNECT_LINKS = [
  ...SOCIAL_LINKS.map(({ name, icon, url }) => ({ name, icon, url })),
  { name: "Email", icon: Mail, url: `mailto:${EMAIL}` },
]

const scrollToSection = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-gray-200 bg-gray-50 text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:text-white">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
      className="relative mx-auto max-w-6xl px-6 pb-8 pt-16"
    >
      <div className="grid gap-12 md:grid-cols-3">
        {/* Brand */}
        <motion.div variants={itemVariants}>
          <div className="mb-4 inline-flex items-center gap-2 text-xl font-medium">
            <Code2 size={22} className="text-blue-500" />
            Ibrahem Mohammad
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Crafting digital experiences with passion, precision, and
            meaningful impact.
          </p>
        </motion.div>

        {/* Navigate */}
        <motion.nav variants={itemVariants} aria-label="Footer">
          <h4 className="mb-4 text-sm font-medium uppercase tracking-widest text-gray-500">
            Navigate
          </h4>
          <ul className="space-y-2">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => scrollToSection(id)}
                  className="text-sm text-gray-600 transition-colors hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </motion.nav>

        {/* Connect */}
        <motion.div variants={itemVariants}>
          <h4 className="mb-4 text-sm font-medium uppercase tracking-widest text-gray-500">
            Connect
          </h4>
          <ul className="space-y-3">
            {CONNECT_LINKS.map(({ name, icon: Icon, url }) => {
              const external = url.startsWith("http")
              return (
                <li key={name}>
                  <a
                    href={url}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-3 text-sm text-gray-600 transition-colors hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400"
                  >
                    <Icon size={18} />
                    {name}
                  </a>
                </li>
              )
            })}
          </ul>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        variants={itemVariants}
        className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 dark:border-gray-800 sm:flex-row"
      >
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Ibrahem Mohammad. Built with React &amp;
          Framer Motion.
        </p>
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-600 transition-colors hover:border-blue-500 hover:text-blue-500 dark:border-gray-700 dark:text-gray-400 dark:hover:border-blue-400 dark:hover:text-blue-400"
        >
          <ArrowUp size={16} />
          Back to top
        </motion.button>
      </motion.div>
    </motion.div>
  </footer>
)

export default Footer

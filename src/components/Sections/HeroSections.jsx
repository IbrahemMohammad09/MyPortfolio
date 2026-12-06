import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, Download, Mail } from "lucide-react"
import { useTheme } from "../../context/ThemeContext"
import { SOCIAL_LINKS } from "../../utils/data"
import { containerVariants, itemVariants } from "../../utils/helper"

import PROFILE_PIC from "../../assets/images/me.png"
import Typewriter from "../Typewriter"

const ROLES = ["Full-Stack Developer", "React Developer", "Web Team Lead"]
const HIGHLIGHTS = ["3+ years experience", "Team Lead at Spark Engineering", "React · Node.js"]

// The CV lives in src/assets/cv/. Replace the PDF there to update the download.
const CV_FILES = import.meta.glob("../../assets/cv/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
})
const CV_URL = Object.values(CV_FILES)[0]

const HERO_LINKS = [
  ...SOCIAL_LINKS.map(({ name, icon, url }) => ({ name, icon, url })),
  { name: "Email", icon: Mail, url: "mailto:ibrahem.a.mohamad@gmail.com" },
]

const imageVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 1, ease: "easeOut", delay: 0.4 },
  },
}

const scrollToSection = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

const HeroSections = () => {
  const { isDarkMode } = useTheme()

  const { scrollY } = useScroll()
  const contentY = useTransform(scrollY, [0, 500], [0, -60])

  const muted = isDarkMode ? "text-gray-400" : "text-gray-600"
  const strong = isDarkMode ? "text-white" : "text-gray-900"

  return (
    <section
      id="home"
      className={`dot-grid relative min-h-screen flex items-center overflow-hidden px-6 pt-24 pb-16 transition-colors duration-500 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-20 right-10 h-72 w-72 rounded-full blur-3xl opacity-20 ${
            isDarkMode ? "bg-blue-500" : "bg-blue-400"
          }`}
        />
        <motion.div
          animate={{ scale: [1.15, 1, 1.15] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute bottom-10 left-10 h-64 w-64 rounded-full blur-3xl opacity-20 ${
            isDarkMode ? "bg-purple-500" : "bg-purple-400"
          }`}
        />
      </div>

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16"
      >
        {/* Profile image: first on mobile, right column on desktop */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={imageVariants}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className={`h-40 w-40 overflow-hidden rounded-3xl border-4 shadow-2xl sm:h-48 sm:w-48 lg:h-96 lg:w-80 ${
                isDarkMode ? "border-gray-800" : "border-white"
              }`}
            >
              <img
                src={PROFILE_PIC}
                alt="Portrait of Ibrahem Mohammad"
                width={1145}
                height={1374}
                className="h-full w-full object-cover"
              />
            </motion.div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-3 rounded-3xl border border-blue-500/30 lg:-inset-4"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 hidden rounded-3xl border border-purple-500/20 lg:block"
            />
          </div>
        </motion.div>

        {/* Text content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.div
            variants={itemVariants}
            className={`mb-4 text-sm font-medium uppercase tracking-widest ${
              isDarkMode ? "text-blue-400" : "text-blue-600"
            }`}
          >
            <Typewriter words={ROLES} />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className={`mb-6 text-4xl font-light leading-tight sm:text-5xl xl:text-7xl ${strong}`}
          >
            Building digital{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text font-medium text-transparent">
              experiences
            </span>{" "}
            that matter
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className={`mx-auto mb-6 max-w-xl text-base font-light leading-relaxed sm:text-lg lg:mx-0 lg:text-xl ${muted}`}
          >
            3+ years building modern web applications with React and Node.js. I lead
            a frontend team and turn ideas into fast, polished products.
          </motion.p>

          <motion.ul
            variants={itemVariants}
            className="mb-10 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  isDarkMode
                    ? "border-gray-800 bg-gray-900/60 text-gray-300"
                    : "border-gray-200 bg-white text-gray-700"
                }`}
              >
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={itemVariants}
            className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection("work")}
              className="rounded-full bg-blue-500 px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-white shadow-lg shadow-blue-500/25 transition-colors hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              View Work
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection("contact")}
              className={`rounded-full border px-8 py-3.5 text-sm font-medium uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                isDarkMode
                  ? "border-gray-700 text-gray-300 hover:border-gray-500"
                  : "border-gray-300 text-gray-700 hover:border-gray-500"
              }`}
            >
              Get in Touch
            </motion.button>
            {CV_URL && (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={CV_URL}
                download="Ibrahem_Mohammad_Lebenslauf.pdf"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium uppercase tracking-wider text-blue-600 transition-colors hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-blue-400"
              >
                <Download size={16} />
                Download CV
              </motion.a>
            )}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-4 lg:justify-start"
          >
            {HERO_LINKS.map(({ name, icon: Icon, url }) => (
              <motion.a
                key={name}
                href={url}
                aria-label={name}
                target={url.startsWith("http") ? "_blank" : undefined}
                rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ y: -3, scale: 1.1 }}
                className={`rounded-full p-3 transition-colors focus-visible:outline-2 focus-visible:outline-blue-500 ${
                  isDarkMode
                    ? "text-gray-400 hover:bg-gray-800 hover:text-white"
                    : "text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                }`}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToSection("skills")}
        aria-label="Scroll to skills"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block ${
          isDarkMode ? "text-gray-600" : "text-gray-400"
        }`}
      >
        <ArrowDown size={20} />
      </motion.button>
    </section>
  )
}

export default HeroSections

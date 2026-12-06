import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Award, ExternalLink } from "lucide-react"
import { COURSES } from "../utils/data"
import { containerVariants, itemVariants } from "../utils/helper"

const ALL = "All"

// Accent colours per provider (falls back to blue)
const PROVIDER_STYLES = {
  Meta: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  IBM: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  W3Schools: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
}

const Courses = () => {
  const [filter, setFilter] = useState(ALL)

  const providers = useMemo(
    () => [ALL, ...new Set(COURSES.map((course) => course.provider))],
    []
  )

  const visible = useMemo(
    () =>
      COURSES.filter((course) => filter === ALL || course.provider === filter)
        .sort((a, b) => Number(b.year) - Number(a.year)),
    [filter]
  )

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
    >
      <motion.div variants={itemVariants} className="mb-8 text-center">
        <div className="mb-3 inline-flex items-center gap-2 text-xl font-medium">
          <Award size={22} className="text-blue-500" />
          Courses &amp; Certifications
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {COURSES.length} verified certificates. Each card links to its
          verification page.
        </p>
      </motion.div>

      {/* Provider filter */}
      <motion.div
        variants={itemVariants}
        role="tablist"
        aria-label="Filter certificates by provider"
        className="mb-8 flex flex-wrap justify-center gap-2"
      >
        {providers.map((provider) => {
          const active = filter === provider
          const count =
            provider === ALL
              ? COURSES.length
              : COURSES.filter((c) => c.provider === provider).length
          return (
            <button
              key={provider}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(provider)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                active
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-gray-300 text-gray-600 hover:border-blue-500/60 dark:border-gray-700 dark:text-gray-400"
              }`}
            >
              {provider}
              <span className={`ml-1.5 text-xs ${active ? "text-white/80" : "text-gray-400"}`}>
                {count}
              </span>
            </button>
          )
        })}
      </motion.div>

      <motion.div
        layout
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map(({ title, provider, year, verificationUrl }) => (
            <motion.a
              key={title}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              whileHover={{ y: -4 }}
              href={verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-500/60 hover:shadow-lg hover:shadow-blue-500/10 dark:border-gray-800 dark:bg-gray-900/60"
            >
              <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-transform duration-500 group-hover:scale-x-100" />

              <div className="mb-4 flex items-center justify-between gap-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    PROVIDER_STYLES[provider] ?? PROVIDER_STYLES.Meta
                  }`}
                >
                  {provider}
                </span>
                <span className="text-xs text-gray-500">{year}</span>
              </div>

              <h4 className="mb-5 text-sm font-medium leading-snug">{title}</h4>

              <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                Verify certificate
                <ExternalLink
                  size={12}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

export default Courses

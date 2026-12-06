import { motion } from "framer-motion"
import SectionHeader from "../SectionHeader"
import CountUp from "../CountUp"
import {
  ADDITIONAL_SKILLS,
  LANGUAGES,
  SKILLS_CATEGORY,
  STATS,
} from "../../utils/data"
import { containerVariants, itemVariants } from "../../utils/helper"

const viewProps = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-80px" },
  variants: containerVariants,
}

const cardClass =
  "rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900/60"

const SkillLabel = ({ name, icon: Icon }) => (
  <span className="inline-flex items-center gap-2">
    {Icon && <Icon size={16} className="shrink-0 text-blue-500" aria-hidden="true" />}
    {name}
  </span>
)

const chipClass =
  "rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-700 transition-colors hover:border-blue-500/60 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-300 dark:hover:text-blue-400"

const SkillsSections = () => (
  <section
    id="skills"
    className="dot-grid relative scroll-mt-20 overflow-hidden bg-gray-50 px-6 py-24 text-gray-900 dark:bg-gray-950 dark:text-white"
  >
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute right-1/4 top-40 h-72 w-72 rounded-full bg-blue-400 opacity-15 blur-3xl dark:bg-blue-500" />
      <div className="absolute bottom-40 left-1/4 h-64 w-64 rounded-full bg-purple-400 opacity-15 blur-3xl dark:bg-purple-500" />
    </div>

    <div className="relative z-10 mx-auto max-w-6xl">
      <SectionHeader
        eyebrow="Technical Expertise"
        title="Skills &"
        highlight="Technologies"
        description="A React.js-focused toolkit, with backend technologies currently in development."
      />

      {/* Categories */}
      <motion.div {...viewProps} className="grid gap-8 lg:grid-cols-2">
        {SKILLS_CATEGORY.map(({ title, icon: Icon, description, skills }) => (
          <motion.div key={title} variants={itemVariants} className={cardClass}>
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20">
                <Icon size={26} />
              </div>
              <div>
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {skills.map(({ name, icon }) => (
                <span key={name} className={chipClass}>
                  <SkillLabel name={name} icon={icon} />
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Tools + Languages */}
      <motion.div {...viewProps} className="mt-8 grid gap-8 lg:grid-cols-3">
        <motion.div variants={itemVariants} className={`${cardClass} lg:col-span-2`}>
          <h3 className="mb-5 text-lg font-medium">Tools &amp; Additional Skills</h3>
          <div className="flex flex-wrap gap-2.5">
            {ADDITIONAL_SKILLS.map(({ name, icon }) => (
              <motion.span
                key={name}
                whileHover={{ y: -2 }}
                className={chipClass}
              >
                <SkillLabel name={name} icon={icon} />
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className={cardClass}>
          <h3 className="mb-5 text-lg font-medium">Languages</h3>
          <div className="flex flex-wrap gap-2.5">
            {LANGUAGES.map((language) => (
              <span key={language} className={chipClass}>
                {language}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <motion.div {...viewProps} className="mt-8 grid grid-cols-3 gap-4 sm:gap-8">
        {STATS.map(({ number, label }) => (
          <motion.div
            key={label}
            variants={itemVariants}
            className="rounded-2xl border border-gray-200 bg-white px-4 py-8 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900/60"
          >
            <div className="mb-2 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-3xl font-medium text-transparent md:text-5xl">
              <CountUp value={number} />
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400 sm:text-sm">
              {label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)

export default SkillsSections

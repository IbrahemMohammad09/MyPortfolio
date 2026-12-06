import { motion } from "framer-motion"
import Courses from "../Courses"
import SectionHeader from "../SectionHeader"
import { JOURNEY_STEPS, PASSIONS } from "../../utils/data"
import { containerVariants, itemVariants } from "../../utils/helper"

import SIGNATURE from "../../assets/images/signature.png"

const viewProps = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-80px" },
  variants: containerVariants,
}

const cardClass =
  "rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/60"

const AboutSections = () => (
  <section
    id="about"
    className="dot-grid relative scroll-mt-20 overflow-hidden bg-gray-50 px-6 py-24 text-gray-900 dark:bg-gray-950 dark:text-white"
  >
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute right-1/3 top-40 h-80 w-80 rounded-full bg-blue-400 opacity-10 blur-3xl dark:bg-blue-500" />
      <div className="absolute bottom-20 left-1/3 h-96 w-96 rounded-full bg-purple-400 opacity-10 blur-3xl dark:bg-purple-500" />
    </div>

    <div className="relative z-10 mx-auto max-w-6xl">
      <SectionHeader eyebrow="Get to Know Me" title="About" highlight="Me" />

      {/* Profile */}
      <motion.div {...viewProps} className="mb-10">
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900/60 md:p-12"
        >
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500" />
          <h3 className="mb-6 text-2xl font-medium">Professional Profile</h3>
          <div className="grid gap-8 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              I’m an IT Software Developer and Full-Stack Web Developer with
              over three years of professional experience building modern web
              applications. I joined Spark Engineering Company in March 2023 as
              a Junior Frontend Developer and was promoted to Web Development
              Team Lead in March 2025.
            </p>
            <p className="leading-relaxed text-gray-600 dark:text-gray-400">
              My primary focus is frontend development with React.js and
              JavaScript. I currently lead a three-member frontend development
              team, coordinate tasks and deadlines, analyze technical
              requirements, mentor junior developers, and conduct code reviews.
              In addition, I have backend development skills in Node.js,
              Express.js, and MongoDB, enabling me to work across different
              areas of full-stack web development.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Passions */}
      <motion.div {...viewProps} className="mb-20 grid gap-6 md:grid-cols-3">
        {PASSIONS.map(({ icon: Icon, title, description }) => (
          <motion.div
            key={title}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className={cardClass}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
              <Icon size={22} />
            </div>
            <h4 className="mb-2 font-medium">{title}</h4>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Journey */}
      <motion.div {...viewProps} className="mx-auto mb-20 max-w-3xl">
        <motion.h3
          variants={itemVariants}
          className="mb-10 text-center text-2xl font-medium"
        >
          My Developer Journey
        </motion.h3>

        <div className="relative">
          <div className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent" />
          <div className="space-y-8">
            {JOURNEY_STEPS.map(({ id, icon: Icon, year, title, company, description }) => (
              <motion.div
                key={id}
                variants={itemVariants}
                className="relative flex gap-6"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25 ring-4 ring-gray-50 dark:ring-gray-950">
                  <Icon size={20} />
                </div>
                <div className={`flex-1 ${cardClass}`}>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-medium">{title}</h4>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                      {year}
                    </span>
                  </div>
                  <a
                    href={company.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-3 inline-block text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {company.title}
                  </a>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Courses */}
      <Courses />

      {/* Signature */}
      <motion.div {...viewProps} className="mt-20 text-center">
        <motion.div variants={itemVariants}>
          <div className="mb-3 text-sm text-gray-500">Crafted with passion by</div>
          <img
            src={SIGNATURE}
            alt="Signature of Ibrahem Mohammad"
            className="mx-auto w-28"
          />
          <div className="mt-2 text-lg font-medium text-blue-500">
            Ibrahem Mohammad
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
)

export default AboutSections

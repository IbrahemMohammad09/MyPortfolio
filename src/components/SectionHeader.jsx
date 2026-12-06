import { motion } from "framer-motion"
import { containerVariants, itemVariants } from "../utils/helper"

const SectionHeader = ({ eyebrow, title, highlight, description }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    variants={containerVariants}
    className="mb-16 text-center"
  >
    <motion.div
      variants={itemVariants}
      className="mb-4 inline-flex items-center gap-3 text-sm font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400"
    >
      <span className="h-px w-8 bg-current opacity-50" />
      {eyebrow}
      <span className="h-px w-8 bg-current opacity-50" />
    </motion.div>

    <motion.h2
      variants={itemVariants}
      className="mb-5 text-3xl font-light md:text-5xl"
    >
      {title}{" "}
      <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text font-medium text-transparent">
        {highlight}
      </span>
    </motion.h2>

    {description && (
      <motion.p
        variants={itemVariants}
        className="mx-auto max-w-2xl text-lg font-light text-gray-600 dark:text-gray-400"
      >
        {description}
      </motion.p>
    )}
  </motion.div>
)

export default SectionHeader

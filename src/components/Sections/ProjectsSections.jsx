import { motion } from "framer-motion"
import SectionHeader from "../SectionHeader"
import ProjectCard from "../ProjectCard"
import { PROJECTS } from "../../utils/data"
import { containerVariants } from "../../utils/helper"

const ProjectsSections = () => (
  <section
    id="work"
    className="relative scroll-mt-20 overflow-hidden bg-white px-6 py-24 text-gray-900 dark:bg-gray-900 dark:text-white"
  >
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute left-1/4 top-20 h-96 w-96 rounded-full bg-blue-400 opacity-10 blur-3xl dark:bg-blue-500" />
      <div className="absolute bottom-20 right-1/4 h-80 w-80 rounded-full bg-purple-400 opacity-10 blur-3xl dark:bg-purple-500" />
    </div>

    <div className="relative z-10 mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Projects"
        title="Recent"
        highlight="Projects"
        description="A collection of projects that showcase my expertise in building modern web applications and solving complex problems."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={containerVariants}
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={index === 0}
          />
        ))}
      </motion.div>
    </div>
  </section>
)

export default ProjectsSections

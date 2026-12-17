import { motion } from "framer-motion"
import { ExternalLink, Server } from "lucide-react"
import { FiGithub } from "react-icons/fi"
import { itemVariants } from "../utils/helper"

const ProjectCard = ({ project, featured = false }) => {
  const isCompleted = project.status === "Completed"

  return (
    <motion.article
      variants={itemVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={`group flex overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-blue-500/10 dark:border-gray-800 dark:bg-gray-950/60 ${
        featured ? "flex-col lg:col-span-3 lg:flex-row" : "flex-col"
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden ${
          featured ? "lg:w-1/2" : ""
        }`}
      >
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className={`w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 ${
                featured ? "h-56 lg:h-full lg:min-h-[22rem]" : "h-48"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </>
        ) : (
          <div
            className={`flex w-full flex-col justify-center gap-3 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 px-6 pb-6 pt-16 text-white ${
              featured ? "min-h-56 lg:h-full lg:min-h-[22rem] lg:px-10" : "h-48 overflow-hidden"
            }`}
          >
            <div className="flex items-center gap-2 text-blue-300">
              <Server size={20} aria-hidden="true" />
              {project.architecture && (
                <span className="font-mono text-xs sm:text-sm">{project.architecture}</span>
              )}
            </div>
            {project.endpoints?.length > 0 && (
              <ul
                aria-label={`${project.title} endpoints`}
                className="space-y-1 font-mono text-xs text-slate-200"
              >
                {project.endpoints.slice(0, featured ? 8 : 4).map((endpoint) => (
                  <li key={endpoint} className="truncate">
                    {endpoint}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-medium text-white ${
            isCompleted ? "bg-emerald-600" : "bg-amber-500"
          }`}
        >
          {isCompleted ? "Completed" : "In Development"}
        </span>
      </div>

      {/* Content */}
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:justify-center lg:p-10" : ""}`}>
        <div className="mb-2 text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
          {project.category}
          {featured && " · Featured"}
        </div>
        <h3 className={`mb-3 font-medium ${featured ? "text-2xl lg:text-3xl" : "text-xl"}`}>
          {project.title}
        </h3>
        <p className="mb-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          {project.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-200/70 px-3 py-1 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live Demo: ${project.title}`}
              className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-600"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
          {project.docsUrl && (
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`API Docs: ${project.title}`}
              className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-600"
            >
              <ExternalLink size={16} />
              API Docs
            </a>
          )}
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Code: ${project.title} on GitHub`}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-gray-500 dark:border-gray-700 dark:text-gray-200 dark:hover:border-gray-500"
            >
              <FiGithub size={16} />
              Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard

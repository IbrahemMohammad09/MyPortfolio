import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { FiGithub } from "react-icons/fi"

const ProjectCard = ({ project, index, isDarkMode }) => {
  const isCompleted = project.status === "Completed"

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      /* تم التعديل إلى max-w-md لزيادة العرض بدرجة متناسقة */
      className="group relative max-w-md mx-auto w-full"
    >
      <div
        className={`rounded-2xl overflow-hidden border transition-all duration-500 ${
          isDarkMode
            ? "bg-gray-900/50 border-gray-800 hover:border-gray-700 hover:shadow-2xl hover:shadow-blue-500/10"
            : "bg-white/80 border-gray-200 hover:border-gray-300 hover:shadow-2xl hover:shadow-blue-500/10"
        } backdrop-blur-sm`}
      >
        {/* Project Image */}
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Project Status */}
          <div className="absolute top-4 left-4">
            <span
              className={`text-white text-xs px-3 py-1 rounded-full font-medium ${
                isCompleted ? "bg-emerald-600" : "bg-amber-500"
              }`}
            >
              {isCompleted ? "Completed" : "In Development"}
            </span>
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 right-4">
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${
                isDarkMode
                  ? "bg-gray-800/80 text-gray-300"
                  : "bg-white/80 text-gray-700"
              } backdrop-blur-sm`}
            >
              {project.category}
            </span>
          </div>

          {/* Desktop hover actions */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 hidden items-center justify-center space-x-4 bg-black/60 backdrop-blur-sm lg:flex"
          >
            <motion.a
              target="_blank"
              rel="noopener noreferrer"
              href={project.liveUrl}
              aria-label={`Open the live demo for ${project.title}`}
              initial={{ y: 20, opacity: 0.5 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex items-center space-x-2 rounded-full bg-blue-500 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-600"
            >
              <ExternalLink size={16} />
              <span>Live Demo</span>
            </motion.a>
            <motion.a
              target="_blank"
              rel="noopener noreferrer"
              href={project.repositoryUrl}
              aria-label={`View the source code for ${project.title} on GitHub`}
              initial={{ y: 20, opacity: 0.5 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="flex items-center space-x-2 rounded-full border border-white/70 bg-gray-900/70 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
            >
              <FiGithub size={16} />
              <span>View Code</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Project Content */}
        <div className="p-6">
          <h3 className="text-xl font-medium mb-3 group-hover:text-blue-500 transition-colors">
            {project.title}
          </h3>

          <p
            className={`text-sm leading-relaxed mb-4 ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className={`text-xs px-3 py-1 rounded-full ${
                  isDarkMode
                    ? "bg-gray-800 text-gray-300"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex justify-center items-center gap-3 lg:hidden">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the live demo for ${project.title}`}
              className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <ExternalLink size={16} />
              <span>Live Demo</span>
            </a>
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View the source code for ${project.title} on GitHub`}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                isDarkMode
                  ? "border-gray-700 text-gray-200 hover:border-gray-500"
                  : "border-gray-300 text-gray-700 hover:border-gray-500"
              }`}
            >
              <FiGithub size={16} />
              <span>View Code</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard

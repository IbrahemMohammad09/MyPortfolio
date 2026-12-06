const TextInput = ({
  id,
  name,
  type = "text",
  autoComplete,
  isDarkMode,
  value,
  handleInputChange,
  textarea = false,
  label,
}) => {
  const fieldProps = {
    id,
    name,
    value,
    required: true,
    placeholder: " ", // lets `placeholder-shown` drive the floating label
    onChange: ({ target }) => handleInputChange(target.value),
    className: `peer w-full rounded-xl border px-4 pt-6 pb-2 transition-all duration-300 outline-none resize-none focus:ring-2 focus:ring-blue-500/30 ${
      isDarkMode
        ? "bg-gray-800/50 border-gray-700 text-white focus:border-blue-500 focus:bg-gray-800/70"
        : "bg-white/80 border-gray-300 text-gray-900 focus:border-blue-500 focus:bg-white"
    }`,
  }

  return (
    <div className="relative">
      {textarea ? (
        <textarea {...fieldProps} rows={5} />
      ) : (
        <input {...fieldProps} type={type} autoComplete={autoComplete} />
      )}
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 top-2 text-xs transition-all duration-200
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-base
          peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-500 ${
            isDarkMode ? "text-gray-400" : "text-gray-500"
          }`}
      >
        {label}
      </label>
    </div>
  )
}

export default TextInput

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"

// Types each word, pauses, deletes it, then moves to the next one.
const Typewriter = ({ words, typeSpeed = 80, deleteSpeed = 40, pause = 1600 }) => {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion) return
    const word = words[index]

    let delay = deleting ? deleteSpeed : typeSpeed
    let next = () => setText(word.slice(0, text.length + (deleting ? -1 : 1)))

    if (!deleting && text === word) {
      delay = pause
      next = () => setDeleting(true)
    } else if (deleting && text === "") {
      delay = 300
      next = () => {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      }
    }

    const timer = setTimeout(next, delay)
    return () => clearTimeout(timer)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause, reduceMotion])

  // Reduced motion: show the first word, no animation
  if (reduceMotion) return <span>{words[0]}</span>

  return (
    <span>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{text}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-[0.15em] animate-pulse bg-current"
      />
    </span>
  )
}

export default Typewriter

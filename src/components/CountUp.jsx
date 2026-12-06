import { useEffect, useRef, useState } from "react"
import { animate, useInView, useReducedMotion } from "framer-motion"

// Counts from 0 up to the number in `value` (e.g. "20+" -> 0...20, then "+")
const CountUp = ({ value, duration = 2 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const reduceMotion = useReducedMotion()

  const target = parseInt(value, 10) || 0
  const suffix = String(value).replace(/^\d+/, "")
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    if (reduceMotion) {
      setCount(target)
      return
    }
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest)),
    })
    return () => controls.stop()
  }, [isInView, reduceMotion, target, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default CountUp

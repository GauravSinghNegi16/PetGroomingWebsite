import { motion } from "framer-motion"

const items = [
  "🐾 1000+ Happy Pets",
  "⭐ 4.9 Star Rating",
  "🛁 Certified Groomers",
  "🧼 Hygienic Equipment",
  "🏆 5+ Years Experience",
]

const TrustBar = () => {
  return (
    <section className="py-6 bg-[#FFFCF9] border-y border-[var(--color-primary)]/10 overflow-hidden">
      <div className="relative overflow-hidden">

        {/* Left Fade */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#FFF8F3] to-transparent z-10" />

        {/* Right Fade */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#FFF8F3] to-transparent z-10" />

        <motion.div
          className="flex gap-20 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >
          {[...items, ...items].map((item, index) => (
            <div
              key={index}
              className="text-[var(--color-dark)] font-semibold text-sm md:text-base tracking-wide opacity-80"
            >
              {item}
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default TrustBar
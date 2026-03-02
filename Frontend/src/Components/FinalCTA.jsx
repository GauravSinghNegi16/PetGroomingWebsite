const FinalCTA = () => {
  return (
    <section className="relative py-32 bg-[var(--color-accent)] overflow-hidden">

      {/* Soft Decorative Glow */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6 text-center text-white">

        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Give Your Pet the Care They Deserve
        </h2>

        <p className="mt-6 text-white/80 text-lg">
          Book a premium grooming session today and let Pawlish pamper your furry friend.
        </p>

        <button className="mt-10 bg-white text-[var(--color-accent)] px-10 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition duration-300">
          Book Appointment Now
        </button>

      </div>
    </section>
  )
}

export default FinalCTA
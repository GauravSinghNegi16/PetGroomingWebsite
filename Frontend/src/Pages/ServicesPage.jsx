import { Scissors, Bath, Sparkles, PawPrint, Check } from "lucide-react"

const services = [
  {
    icon: <Scissors size={32} />,
    title: "Haircut & Styling",
    desc: "Professional grooming tailored to your pet’s breed, comfort and style preferences.",
  },
  {
    icon: <Bath size={32} />,
    title: "Bath & Blow Dry",
    desc: "Deep cleansing using premium pet-safe shampoos for a shiny and healthy coat.",
  },
  {
    icon: <Sparkles size={32} />,
    title: "Full Spa Therapy",
    desc: "Complete relaxation package including massage and coat conditioning.",
  },
  {
    icon: <PawPrint size={32} />,
    title: "Nail & Paw Care",
    desc: "Careful trimming, paw cleaning, and hygiene maintenance.",
  },
]

const ServicesPage = () => {
  return (
    <div className="pt-28">

      {/* Page Hero */}
      <section className="py-20 bg-[#FFF6F1] text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-dark)]">
          Our Grooming Services
        </h1>
        <p className="mt-6 text-[var(--color-dark)]/70 max-w-2xl mx-auto">
          Designed with love, delivered with care — premium grooming experiences
          for your furry companions.
        </p>
      </section>

      {/* Detailed Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          {services.map((service, index) => (
            <div
              key={index}
              className="p-10 rounded-[32px] bg-[#F9F4EF] shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
            >
              <div className="mb-6 text-[var(--color-accent)]">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold text-[var(--color-dark)]">
                {service.title}
              </h3>

              <p className="mt-4 text-[var(--color-dark)]/70 leading-relaxed">
                {service.desc}
              </p>

              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[var(--color-accent)]" />
                  Safe & Hygienic Tools
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[var(--color-accent)]" />
                  Certified Groomers
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[var(--color-accent)]" />
                  Stress-Free Handling
                </li>
              </ul>
            </div>
          ))}

        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-[#FFFCF9] text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)]">
          How It Works
        </h2>

        <div className="mt-16 max-w-5xl mx-auto grid md:grid-cols-3 gap-10 px-6">

          {["Book Appointment", "We Pamper Your Pet", "Happy Tail Home"].map(
            (step, index) => (
              <div key={index} className="p-8 bg-white rounded-[28px] shadow">
                <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <p className="mt-6 font-semibold text-[var(--color-dark)]">
                  {step}
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--color-accent)] text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Book a Grooming Session?
        </h2>
        <button className="mt-8 bg-white text-[var(--color-accent)] px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
          Book Now
        </button>
      </section>

    </div>
  )
}

export default ServicesPage
import { Scissors, Bath, Sparkles, PawPrint } from "lucide-react"

const services = [
    {
        icon: <Scissors size={24} />,
        title: "Haircut & Styling",
        desc: "Professional grooming tailored to your pet’s breed and comfort."
    },
    {
        icon: <Bath size={24} />,
        title: "Bath & Blow Dry",
        desc: "Gentle cleansing with premium, pet-safe products."
    },
    {
        icon: <Sparkles size={24} />,
        title: "Full Spa Care",
        desc: "Complete relaxation package for a healthy, shiny coat."
    },
    {
        icon: <PawPrint size={24} />,
        title: "Nail & Paw Care",
        desc: "Careful trimming and hygiene maintenance."
    }
]

const Services = () => {
    return (
        <section className="py-28 bg-[#FFFCF9]">
            <div className="max-w-7xl mx-auto px-6 text-center">

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)]">
                    Our Premium Services
                </h2>

                <p className="mt-4 text-[var(--color-dark)]/70 max-w-2xl mx-auto">
                    Everything your pet needs to look great, feel fresh, and stay healthy.
                </p>

                {/* Grid */}
                <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-[32px] bg-[#FFF8F3] shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-3 transition-all duration-500"
                        >

                            {/* Icon */}
                            <div className="mb-6 flex justify-center">
                                <div className="w-14 h-14 rounded-full bg-[var(--color-accent)]/15 flex items-center justify-center text-[var(--color-accent)] transition-all duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white">
                                    {service.icon}
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-semibold text-[var(--color-dark)]">
                                {service.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-3 text-sm text-[var(--color-dark)]/70 leading-relaxed">
                                {service.desc}
                            </p>

                        </div>
                    ))}

                </div>

                {/* CTA */}
                <button className="mt-16 bg-[var(--color-accent)] text-white px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
                    View All Services
                </button>

            </div>
        </section>
    )
}

export default Services
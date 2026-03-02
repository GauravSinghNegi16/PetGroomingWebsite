import { Check } from "lucide-react"

const AboutPage = () => {
    return (
        <div className="pt-28">

            {/* Page Hero */}
            <section className="py-20 bg-[#FFF6F1] text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-dark)]">
                    About Pawlish
                </h1>
                <p className="mt-6 text-[var(--color-dark)]/70 max-w-2xl mx-auto">
                    Where passion meets professional pet care.
                </p>
            </section>

            {/* Story Section */}
            <section className="py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

                    <div>
                        <h2 className="text-3xl font-bold text-[var(--color-dark)]">
                            Our Story
                        </h2>
                        <p className="mt-6 text-[var(--color-dark)]/70 leading-relaxed">
                            Pawlish was founded with a simple belief — grooming should never
                            feel stressful for pets. What started as a small local studio has
                            grown into a premium grooming destination trusted by hundreds of
                            pet parents.
                        </p>
                        <p className="mt-4 text-[var(--color-dark)]/70 leading-relaxed">
                            Our goal is to combine expert grooming techniques with genuine
                            love and care, ensuring every visit feels like a spa day.
                        </p>
                    </div>

                    <div className="bg-[#F9F4EF] p-10 rounded-[36px] shadow">
                        <h3 className="text-xl font-semibold text-[var(--color-dark)]">
                            Why Choose Us
                        </h3>
                        <ul className="mt-6 space-y-4 text-sm">
                            {[
                                "Certified & Experienced Groomers",
                                "Stress-Free & Gentle Handling",
                                "Premium Pet-Safe Products",
                                "Modern & Hygienic Equipment",
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <Check size={18} className="text-[var(--color-accent)]" />
                                    <span className="text-[var(--color-dark)]/80">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-[#FFFCF9]">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">

                    <div className="p-10 bg-white rounded-[32px] shadow">
                        <h3 className="text-2xl font-semibold text-[var(--color-dark)]">
                            Our Mission
                        </h3>
                        <p className="mt-4 text-[var(--color-dark)]/70 leading-relaxed">
                            To create a safe, calm, and premium grooming experience where pets
                            feel comfortable and cared for every step of the way.
                        </p>
                    </div>

                    <div className="p-10 bg-white rounded-[32px] shadow">
                        <h3 className="text-2xl font-semibold text-[var(--color-dark)]">
                            Our Vision
                        </h3>
                        <p className="mt-4 text-[var(--color-dark)]/70 leading-relaxed">
                            To become the most trusted pet grooming brand, known for
                            compassion, quality, and exceptional service.
                        </p>
                    </div>

                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 bg-white text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)]">
                    Meet Our Grooming Experts
                </h2>

                <div className="mt-16 max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-10">

                    {["Olivia", "Aarav", "Meera"].map((name, index) => (
                        <div
                            key={index}
                            className="p-8 bg-[#F9F4EF] rounded-[32px] shadow"
                        >
                            <div className="w-24 h-24 mx-auto rounded-full bg-[var(--color-primary)]/30 mb-6"></div>
                            <h4 className="font-semibold text-[var(--color-dark)]">
                                {name}
                            </h4>
                            <p className="text-sm text-[var(--color-dark)]/60">
                                Certified Groomer
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-[var(--color-accent)] text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold">
                    Let’s Give Your Pet the Best Care
                </h2>
                <button className="mt-8 bg-white text-[var(--color-accent)] px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
                    Book Appointment
                </button>
            </section>

        </div>
    )
}

export default AboutPage
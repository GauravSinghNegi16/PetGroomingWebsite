import aboutImage from "../assets/images/about-dog.jpg"
import { Check } from "lucide-react"

const features = [
    "Certified & Experienced Groomers",
    "Stress-Free & Gentle Handling",
    "Premium, Pet-Safe Products",
]

const About = () => {
    return (
        <section className="py-28 bg-[#FFF6F1]">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

                {/* LEFT IMAGE */}
                <div className="relative flex justify-center">

                    {/* Soft Background Shape */}
                    <div className="absolute -z-10 w-[420px] h-[420px] bg-[var(--color-accent)]/10 rounded-full blur-3xl"></div>

                    <div className="rounded-[36px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
                        <img
                            src={aboutImage}
                            alt="Pet Grooming at Pawlish"
                            className="w-[420px] h-[500px] object-cover"
                        />
                    </div>
                </div>

                {/* RIGHT CONTENT */}
                <div>
                    <p className="text-sm uppercase tracking-widest text-[var(--color-accent)] font-semibold">
                        About Pawlish
                    </p>

                    <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[var(--color-dark)] leading-snug">
                        Where Care Meets Comfort for Your Beloved Pets
                    </h2>

                    <p className="mt-6 text-[var(--color-dark)]/70 leading-relaxed max-w-xl">
                        At Pawlish, we believe grooming should be more than just a service.
                        It’s a calming, loving experience designed to make your pet feel safe,
                        relaxed, and truly pampered. Our expert team ensures every visit feels
                        like a spa day.
                    </p>

                    {/* Features */}
                    <div className="mt-8 space-y-4">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[var(--color-accent)]/15 flex items-center justify-center text-[var(--color-accent)]">
                                    <Check size={16} strokeWidth={3} />
                                </div>
                                <p className="text-[var(--color-dark)] font-medium">
                                    {feature}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <button className="mt-10 bg-[var(--color-accent)] text-white px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
                        Learn More
                    </button>
                </div>

            </div>
        </section>
    )
}

export default About
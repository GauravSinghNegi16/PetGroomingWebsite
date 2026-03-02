import dogImage from "../assets/images/dog-hero.png"
import { Star } from "lucide-react"

const Hero = () => {
    return (
        <section className="pt-32 pb-24 bg-[var(--color-cream)] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-20">

                {/* LEFT CONTENT */}
                <div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] text-[var(--color-dark)]">
                        Premium Care for <br />
                        <span className="text-[var(--color-accent)]">
                            Happy Tails
                        </span>
                    </h1>

                    <p className="mt-6 text-lg text-[var(--color-dark)]/70 max-w-xl">
                        Certified groomers, hygienic tools, and a calm,
                        stress-free experience your pet will absolutely love.
                    </p>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-wrap gap-4">
                        <button className="bg-[var(--color-accent)] text-white px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
                            Book Appointment
                        </button>

                        <button className="border border-[var(--color-primary)] text-[var(--color-dark)] px-8 py-3 rounded-full hover:bg-[var(--color-primary)]/20 transition duration-300">
                            View Services
                        </button>
                    </div>

                    {/* Rating */}
                    <div className="mt-8 flex items-center gap-4">
                        <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    size={18}
                                    className="fill-[#F4B400] text-[#F4B400]"
                                    strokeWidth={1}
                                />
                            ))}
                        </div>
                        <p className="text-[var(--color-dark)]/70 text-sm md:text-base">
                            4.9 Rating from 500+ Happy Pet Parents
                        </p>
                    </div>
                </div>

                {/* RIGHT IMAGE SECTION */}
                <div className="relative flex justify-center">

                    {/* Soft Glow Background */}
                    <div className="absolute -z-10 w-[480px] h-[480px] bg-[var(--color-primary)] rounded-full blur-3xl opacity-30"></div>

                    {/* Image Card */}
                    <div className="relative rounded-[32px] overflow-hidden shadow-2xl">
                        <img
                            src={dogImage}
                            alt="Happy Groomed Dog"
                            className="w-[420px] md:w-[500px] h-[500px] object-cover"
                        />

                        {/* Floating Badge */}
                        <div className="absolute bottom-5 left-5 bg-white rounded-full px-4 py-1.5 shadow-sm text-sm font-medium flex items-center gap-2">
                            <span>🐾</span>
                            <span>100+ Pets Groomed</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero
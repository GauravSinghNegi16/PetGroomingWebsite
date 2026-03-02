import { Star } from "lucide-react"

const testimonials = [
    {
        name: "Emily Johnson",
        role: "Pet Parent",
        review:
            "Pawlish completely transformed my dog’s grooming experience. The staff is gentle, professional, and truly caring.",
    },
    {
        name: "Daniel Smith",
        role: "Dog Owner",
        review:
            "The spa care package is worth every penny. My pet comes home relaxed and looking amazing every time.",
    },
    {
        name: "Sophia Lee",
        role: "Cat Owner",
        review:
            "Clean environment, friendly team, and premium products. I trust Pawlish with my furry family.",
    },
]

const Testimonials = () => {
    return (
        <section className="w-full py-28 bg-[#FFFCF9]">
            <div className="max-w-7xl mx-auto px-6 text-center">

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)]">
                    What Our Clients Say
                </h2>

                <p className="mt-4 text-[var(--color-dark)]/70 max-w-2xl mx-auto">
                    Trusted by hundreds of happy pet parents.
                </p>

                {/* Cards */}
                <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-[32px] bg-[#FFF8F3] shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2"
                        >
                            {/* Stars */}
                            <div className="flex justify-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        className="fill-yellow-400 text-yellow-400"
                                        strokeWidth={1}
                                    />
                                ))}
                            </div>

                            {/* Review */}
                            <p className="text-[var(--color-dark)]/80 text-sm leading-relaxed">
                                "{item.review}"
                            </p>

                            {/* Name */}
                            <div className="mt-6">
                                <p className="font-semibold text-[var(--color-dark)]">
                                    {item.name}
                                </p>
                                <p className="text-xs text-[var(--color-dark)]/60">
                                    {item.role}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default Testimonials
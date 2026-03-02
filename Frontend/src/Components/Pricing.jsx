import { Check } from "lucide-react"

const plans = [
    {
        name: "Basic Groom",
        price: "₹999",
        features: [
            "Bath & Blow Dry",
            "Nail Trimming",
            "Ear Cleaning",
            "Basic Styling",
        ],
    },
    {
        name: "Full Spa",
        price: "₹1999",
        featured: true,
        features: [
            "Everything in Basic",
            "Haircut & Styling",
            "Premium Shampoo",
            "Paw Massage",
        ],
    },
    {
        name: "Luxury Care",
        price: "₹2999",
        features: [
            "Everything in Spa",
            "Skin Treatment",
            "Coat Conditioning",
            "Aromatherapy Session",
        ],
    },
]

const Pricing = () => {
    return (
        <section className="py-28 bg-[#FFFCF9]">
            <div className="max-w-7xl mx-auto px-6 text-center">

                <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)]">
                    Simple & Transparent Pricing
                </h2>

                <p className="mt-4 text-[var(--color-dark)]/70 max-w-2xl mx-auto">
                    Choose the perfect grooming package for your furry friend.
                </p>

                <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`p-10 rounded-[36px] transition-all duration-500 
              ${plan.featured
                                    ? "bg-[#FFF8F3] shadow-[0_20px_60px_rgba(0,0,0,0.08)] scale-105"
                                    : "bg-[#FFFCF9] shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
                                }`}
                        >
                            <h3 className="text-xl font-semibold text-[var(--color-dark)]">
                                {plan.name}
                            </h3>

                            <p className="mt-4 text-3xl font-bold text-[var(--color-accent)]">
                                {plan.price}
                            </p>

                            <div className="mt-8 space-y-4 text-left">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <Check
                                            size={18}
                                            className="text-[var(--color-accent)]"
                                        />
                                        <span className="text-[var(--color-dark)]/80 text-sm">
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <button
                                className={`mt-10 w-full py-3 rounded-full transition duration-300
                ${plan.featured
                                        ? "bg-[var(--color-accent)] text-white hover:shadow-lg"
                                        : "border border-[var(--color-primary)] text-[var(--color-dark)] hover:bg-[var(--color-primary)]/20"
                                    }`}
                            >
                                Book Now
                            </button>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default Pricing
import { Check } from "lucide-react"

const plans = [
  {
    name: "Basic Groom",
    price: "₹999",
    description: "Perfect for regular hygiene maintenance.",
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
    description: "Our most popular complete grooming package.",
    features: [
      "Everything in Basic",
      "Haircut & Styling",
      "Premium Shampoo",
      "Paw Massage",
      "Coat Conditioning",
    ],
  },
  {
    name: "Luxury Care",
    price: "₹2999",
    description: "Ultimate relaxation and coat therapy.",
    features: [
      "Everything in Spa",
      "Skin Treatment",
      "Aromatherapy",
      "Premium Coat Treatment",
      "Extended Massage",
    ],
  },
]

const PricingPage = () => {
  return (
    <div className="pt-28">

      {/* Page Hero */}
      <section className="py-20 bg-[#FFF6F1] text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-dark)]">
          Grooming Packages & Pricing
        </h1>
        <p className="mt-6 text-[var(--color-dark)]/70 max-w-2xl mx-auto">
          Transparent pricing. No hidden charges. Just premium care.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={`p-10 rounded-[36px] transition-all duration-500 ${
                plan.featured
                  ? "bg-[#F9F4EF] shadow-[0_20px_60px_rgba(0,0,0,0.08)] scale-105"
                  : "bg-[#FFFCF9] shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
              }`}
            >
              <h3 className="text-2xl font-semibold text-[var(--color-dark)]">
                {plan.name}
              </h3>

              <p className="mt-4 text-3xl font-bold text-[var(--color-accent)]">
                {plan.price}
              </p>

              <p className="mt-3 text-sm text-[var(--color-dark)]/70">
                {plan.description}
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
                className={`mt-10 w-full py-3 rounded-full transition duration-300 ${
                  plan.featured
                    ? "bg-[var(--color-accent)] text-white hover:shadow-lg"
                    : "border border-[var(--color-primary)] text-[var(--color-dark)] hover:bg-[var(--color-primary)]/20"
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}

        </div>
      </section>

      {/* Add-Ons Section */}
      <section className="py-24 bg-[#FFFCF9] text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)]">
          Optional Add-Ons
        </h2>

        <div className="mt-16 max-w-4xl mx-auto grid md:grid-cols-2 gap-8 px-6">

          {[
            { name: "Teeth Cleaning", price: "₹499" },
            { name: "Flea Treatment", price: "₹699" },
            { name: "Deshedding Treatment", price: "₹799" },
            { name: "Special Coat Mask", price: "₹599" },
          ].map((addon, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-[28px] shadow flex justify-between items-center"
            >
              <span className="text-[var(--color-dark)] font-medium">
                {addon.name}
              </span>
              <span className="text-[var(--color-accent)] font-semibold">
                {addon.price}
              </span>
            </div>
          ))}

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)]">
          Frequently Asked Questions
        </h2>

        <div className="mt-12 max-w-3xl mx-auto space-y-6 px-6 text-left">

          <div className="p-6 bg-[#F9F4EF] rounded-[28px]">
            <h4 className="font-semibold text-[var(--color-dark)]">
              How long does a grooming session take?
            </h4>
            <p className="mt-2 text-sm text-[var(--color-dark)]/70">
              Typically 1–2 hours depending on breed and selected package.
            </p>
          </div>

          <div className="p-6 bg-[#F9F4EF] rounded-[28px]">
            <h4 className="font-semibold text-[var(--color-dark)]">
              Are your products safe?
            </h4>
            <p className="mt-2 text-sm text-[var(--color-dark)]/70">
              Yes, we use only certified, pet-safe, and skin-friendly products.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--color-accent)] text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Book Your Pet’s Spa Day?
        </h2>
        <button className="mt-8 bg-white text-[var(--color-accent)] px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
          Book Now
        </button>
      </section>

    </div>
  )
}

export default PricingPage  
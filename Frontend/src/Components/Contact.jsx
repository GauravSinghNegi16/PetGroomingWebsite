import { useState } from "react"

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pet: "",
    service: "",
    date: "",
    message: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(form)
    alert("Booking request submitted!")
  }

  return (
    <section className="py-28 bg-[#FFF6F1]">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-dark)]">
            Book Your Appointment
          </h2>
          <p className="mt-4 text-[var(--color-dark)]/70">
            Fill in the details and we’ll contact you shortly.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-10 rounded-[36px] shadow-[0_20px_60px_rgba(0,0,0,0.06)] space-y-6"
        >

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <select
              name="pet"
              onChange={handleChange}
              required
              className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              <option value="">Select Pet Type</option>
              <option>Dog</option>
              <option>Cat</option>
              <option>Other</option>
            </select>

            <select
              name="service"
              onChange={handleChange}
              required
              className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              <option value="">Select Service</option>
              <option>Basic Groom</option>
              <option>Full Spa</option>
              <option>Luxury Care</option>
            </select>

          </div>

          <input
            type="date"
            name="date"
            onChange={handleChange}
            required
            className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />

          <textarea
            name="message"
            placeholder="Additional Notes (optional)"
            rows="4"
            onChange={handleChange}
            className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />

          <button
            type="submit"
            className="w-full bg-[var(--color-accent)] text-white py-4 rounded-full font-semibold hover:shadow-lg hover:scale-[1.02] transition duration-300"
          >
            Submit Booking Request
          </button>

        </form>
      </div>
    </section>
  )
}

export default Contact
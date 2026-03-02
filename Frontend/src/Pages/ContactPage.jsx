import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { useState } from "react"

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message sent successfully!")
  }

  return (
    <div className="pt-28">

      {/* Page Hero */}
      <section className="py-20 bg-[#FFF6F1] text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-dark)]">
          Contact Pawlish
        </h1>
        <p className="mt-6 text-[var(--color-dark)]/70 max-w-2xl mx-auto">
          We’re here to answer your questions and help you book the perfect grooming session.
        </p>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">

          {/* Left Info */}
          <div className="space-y-8">

            <div className="flex items-start gap-4">
              <MapPin className="text-[var(--color-accent)]" />
              <div>
                <h4 className="font-semibold text-[var(--color-dark)]">
                  Location
                </h4>
                <p className="text-sm text-[var(--color-dark)]/70">
                  Malviya Nagar, Jaipur, Rajasthan
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-[var(--color-accent)]" />
              <div>
                <h4 className="font-semibold text-[var(--color-dark)]">
                  Phone
                </h4>
                <p className="text-sm text-[var(--color-dark)]/70">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-[var(--color-accent)]" />
              <div>
                <h4 className="font-semibold text-[var(--color-dark)]">
                  Email
                </h4>
                <p className="text-sm text-[var(--color-dark)]/70">
                  hello@pawlish.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-[var(--color-accent)]" />
              <div>
                <h4 className="font-semibold text-[var(--color-dark)]">
                  Working Hours
                </h4>
                <p className="text-sm text-[var(--color-dark)]/70">
                  Mon – Sat: 10 AM – 7 PM
                </p>
              </div>
            </div>

          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#F9F4EF] p-10 rounded-[36px] shadow space-y-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl border border-[var(--color-primary)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />

            <button
              type="submit"
              className="w-full bg-[var(--color-accent)] text-white py-4 rounded-full font-semibold hover:shadow-lg hover:scale-[1.02] transition duration-300"
            >
              Send Message
            </button>
          </form>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--color-accent)] text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Pamper Your Pet?
        </h2>
        <button className="mt-8 bg-white text-[var(--color-accent)] px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
          Book Appointment
        </button>
      </section>

    </div>
  )
}

export default ContactPage
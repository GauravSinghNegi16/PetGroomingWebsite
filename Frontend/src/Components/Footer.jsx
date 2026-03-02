import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-[#F9F4EF] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Grid */}
        <div className="grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-dark)]">
              Paw<span className="text-[var(--color-accent)]">lish</span>
            </h3>
            <p className="mt-4 text-sm text-[var(--color-dark)]/70 leading-relaxed">
              Premium pet grooming services designed with care, comfort,
              and love for your furry companions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[var(--color-dark)]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-dark)]/70">
              <li><a href="#" className="hover:text-[var(--color-accent)]">Home</a></li>
              <li><a href="#services" className="hover:text-[var(--color-accent)]">Services</a></li>
              <li><a href="#about" className="hover:text-[var(--color-accent)]">About</a></li>
              <li><a href="#contact" className="hover:text-[var(--color-accent)]">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-[var(--color-dark)]">
              Contact
            </h4>
            <ul className="mt-4 space-y-4 text-sm text-[var(--color-dark)]/70">
              <li className="flex items-center gap-2">
                <MapPin size={16} /> Malviya Nagar, Jaipur
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} /> hello@pawlish.com
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-[var(--color-dark)]">
              Follow Us
            </h4>
            <div className="mt-4 flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow hover:bg-[var(--color-accent)] hover:text-white transition"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow hover:bg-[var(--color-accent)] hover:text-white transition"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-[var(--color-primary)]/20 pt-6 text-center text-sm text-[var(--color-dark)]/60">
          © {new Date().getFullYear()} Pawlish Pet Spa. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer
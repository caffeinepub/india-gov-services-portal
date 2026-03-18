import { Mail, MessageCircle } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-india-navy text-white mt-16">
      <div className="container max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-bold mb-3">
              🇮🇳 India Gov Services
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Helping citizens navigate Indian government services with ease and
              confidence.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-3 text-white/90">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  All Services
                </a>
              </li>
              <li>
                <a
                  href="/helpdesk"
                  className="hover:text-white transition-colors"
                >
                  Helpdesk
                </a>
              </li>
              <li>
                <a
                  href="https://uidai.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  UIDAI Portal
                </a>
              </li>
              <li>
                <a
                  href="https://www.passportindia.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Passport Seva
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-3 text-white/90">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/918169660068"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp_link"
                className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
                style={{ color: "#25D366" }}
              >
                <MessageCircle size={16} />
                +91 81696 60068 (WhatsApp)
              </a>
              <a
                href="mailto:yadavalok432006@gmail.com"
                data-ocid="footer.gmail_link"
                className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
                style={{ color: "#EA4335" }}
              >
                <Mail size={16} />
                yadavalok432006@gmail.com
              </a>
              <p className="text-xs text-white/40 mt-2">
                Mon–Sat, 9am – 8pm IST
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/70 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p>
            This portal provides guidance only. Official services are provided
            by respective government bodies.
          </p>
        </div>
      </div>
    </footer>
  );
}

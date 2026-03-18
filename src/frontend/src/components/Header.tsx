import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/helpdesk", label: "Helpdesk" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-border shadow-xs">
      {/* Tricolor top line */}
      <div className="h-1 flex">
        <div className="flex-1" style={{ backgroundColor: "#FF9933" }} />
        <div className="flex-1 bg-white border-x border-gray-200" />
        <div className="flex-1" style={{ backgroundColor: "#138808" }} />
      </div>
      <div className="container max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link
            to="/"
            className="flex items-center gap-2 font-display text-xl font-bold text-india-navy"
          >
            🇮🇳 <span>India Gov Services</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`nav.${link.label.toLowerCase()}_link`}
                className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                activeProps={{
                  className:
                    "px-4 py-2 rounded-lg text-sm font-medium text-primary bg-primary/10",
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/918169660068"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="nav.whatsapp_button"
              className="ml-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: "#25D366" }}
            >
              💬 Get Help
            </a>
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.mobile_menu_button"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="md:hidden py-3 border-t border-border flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                data-ocid={`nav.mobile.${link.label.toLowerCase()}_link`}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/918169660068"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white text-center mt-1"
              style={{ backgroundColor: "#25D366" }}
            >
              💬 Get Help on WhatsApp
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

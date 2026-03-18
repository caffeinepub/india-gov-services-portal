import { Mail, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const WHATSAPP_URL = "https://wa.me/918169660068";
const GMAIL_URL = "mailto:yadavalok432006@gmail.com";

export function FloatingContact() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-2"
          >
            <a
              href={GMAIL_URL}
              data-ocid="floating.gmail_button"
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-white font-semibold text-sm shadow-elevated transition-all hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: "#EA4335" }}
            >
              <Mail size={16} />
              Email on Gmail
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="floating.whatsapp_link"
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-white font-semibold text-sm shadow-elevated transition-all hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: "#25D366" }}
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setExpanded(!expanded)}
        data-ocid="floating.contact_toggle"
        className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-elevated transition-colors"
        style={{ backgroundColor: expanded ? "#555" : "#25D366" }}
        aria-label={expanded ? "Close contact options" : "Contact via WhatsApp"}
      >
        <AnimatePresence mode="wait">
          {expanded ? (
            <motion.span
              key="close"
              initial={{ rotate: -90 }}
              animate={{ rotate: 0 }}
              exit={{ rotate: 90 }}
            >
              <X size={24} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90 }}
              animate={{ rotate: 0 }}
              exit={{ rotate: -90 }}
            >
              <MessageCircle size={24} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

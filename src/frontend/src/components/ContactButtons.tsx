import { Mail, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/918169660068";
const GMAIL_URL = "mailto:yadavalok432006@gmail.com";

interface ContactButtonsProps {
  layout?: "row" | "column";
  size?: "sm" | "md" | "lg";
  label?: string;
}

export function ContactButtons({
  layout = "row",
  size = "md",
  label,
}: ContactButtonsProps) {
  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-5 py-2.5 text-base gap-2.5",
  };

  const iconSize = size === "sm" ? 14 : size === "lg" ? 20 : 16;

  return (
    <div
      className={`flex ${layout === "column" ? "flex-col" : "flex-row flex-wrap"} gap-2`}
    >
      {label && (
        <p className="text-xs text-muted-foreground w-full mb-0.5">{label}</p>
      )}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="contact.whatsapp_button"
        className={`inline-flex items-center justify-center font-semibold rounded-lg text-white transition-all hover:opacity-90 active:scale-95 ${sizeClasses[size]}`}
        style={{ backgroundColor: "#25D366" }}
      >
        <MessageCircle size={iconSize} />
        WhatsApp
      </a>
      <a
        href={GMAIL_URL}
        data-ocid="contact.gmail_button"
        className={`inline-flex items-center justify-center font-semibold rounded-lg text-white transition-all hover:opacity-90 active:scale-95 ${sizeClasses[size]}`}
        style={{ backgroundColor: "#EA4335" }}
      >
        <Mail size={iconSize} />
        Gmail
      </a>
    </div>
  );
}

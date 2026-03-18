import { ContactButtons } from "@/components/ContactButtons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, HelpCircle, Mail, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";

const faqs = [
  {
    q: "How long does Aadhaar enrollment take?",
    a: "After submitting your enrollment at an official center, Aadhaar is typically generated and available for download within 90 days. You can check status using your EID on the UIDAI portal.",
  },
  {
    q: "Can I apply for PAN card online?",
    a: "Yes! You can apply through NSDL or UTIITSL portal online. Fill Form 49A, upload documents, and your PAN card will be delivered by post within 15 working days.",
  },
  {
    q: "What is the difference between e-Aadhaar and physical Aadhaar?",
    a: "e-Aadhaar is a password-protected PDF downloaded from the UIDAI website. It has the same validity as a physical Aadhaar card and is accepted across all government and private services.",
  },
  {
    q: "How do I link Aadhaar with PAN?",
    a: "You can link Aadhaar-PAN on the Income Tax e-filing portal (incometax.gov.in). The deadline for linking is March 31, 2024.",
  },
  {
    q: "Is it safe to share my Aadhaar number?",
    a: "Share your Aadhaar only with trusted official entities. Use masked Aadhaar (showing only last 4 digits) for non-essential purposes. Never share your OTP or biometrics.",
  },
  {
    q: "What documents are needed for a passport?",
    a: "You need Aadhaar card, proof of date of birth (birth certificate/10th marksheet), address proof, and passport-size photographs. Non-ECR applicants may need additional documents.",
  },
  {
    q: "How can I get my Voter ID in digital form?",
    a: "You can download e-EPIC (digital Voter ID) from the Voter Helpline App or the NVSP portal (nvsp.in) after KYC verification. It has the same validity as the physical card.",
  },
  {
    q: "I made a mistake in my PAN application. What do I do?",
    a: "You can apply for PAN correction online through NSDL or UTIITSL portal. Fill the correction/change form, upload correct documents, and your corrected PAN will be dispatched within 15 working days.",
  },
];

export function HelpdeskPage() {
  return (
    <main className="container max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold mb-2">
            Helpdesk & Support
          </h1>
          <p className="text-muted-foreground">
            Get expert help with government services. We&apos;re available via
            WhatsApp and Email.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          <Card
            data-ocid="helpdesk.whatsapp_card"
            className="border-2 shadow-card"
            style={{ borderColor: "#25D366" }}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <MessageCircle size={22} style={{ color: "#25D366" }} />
                WhatsApp Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Chat with us instantly on WhatsApp for quick guidance on any
                government service.
              </p>
              <p className="font-bold text-lg mb-1">+91 81696 60068</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mb-4">
                <Clock size={12} /> Available: Mon–Sat, 9am–8pm
              </p>
              <a
                href="https://wa.me/918169660068"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="helpdesk.whatsapp_button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-all"
                style={{ backgroundColor: "#25D366" }}
              >
                <MessageCircle size={16} /> Start WhatsApp Chat
              </a>
            </CardContent>
          </Card>

          <Card
            data-ocid="helpdesk.gmail_card"
            className="border-2 shadow-card"
            style={{ borderColor: "#EA4335" }}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Mail size={22} style={{ color: "#EA4335" }} />
                Email Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Send us a detailed email and we&apos;ll get back to you with
                step-by-step guidance.
              </p>
              <p className="font-bold mb-1 break-all">
                yadavalok432006@gmail.com
              </p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mb-4">
                <Clock size={12} /> Response within 24 hours
              </p>
              <a
                href="mailto:yadavalok432006@gmail.com"
                data-ocid="helpdesk.gmail_button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-all"
                style={{ backgroundColor: "#EA4335" }}
              >
                <Mail size={16} /> Send an Email
              </a>
            </CardContent>
          </Card>
        </div>

        {/* What we help with */}
        <Card className="mb-10 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone size={20} className="text-primary" />
              What We Help With
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Aadhaar Enrollment",
                "Aadhaar Updates",
                "PAN Card Application",
                "PAN Correction",
                "Passport Services",
                "Voter ID Registration",
                "Driving Licence",
                "Birth Certificate",
                "Caste Certificate",
                "Income Certificate",
                "Ration Card",
                "EPF/PF Withdrawal",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm">
                  <span className="text-india-green">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* FAQs */}
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
            <HelpCircle size={24} className="text-primary" /> Frequently Asked
            Questions
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${i}`}
                data-ocid={`helpdesk.faq.item.${i + 1}`}
                className="border border-border rounded-lg px-4"
              >
                <AccordionTrigger className="text-sm font-medium text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Bottom CTA */}
        <div
          className="rounded-2xl p-6 text-center"
          style={{ background: "linear-gradient(135deg, #f0fdf4, #eff6ff)" }}
        >
          <h3 className="font-bold text-xl mb-2">Still have questions?</h3>
          <p className="text-muted-foreground text-sm mb-5">
            Don&apos;t worry — reach out and we&apos;ll sort it out for you
            personally.
          </p>
          <div className="flex justify-center">
            <ContactButtons layout="row" size="lg" />
          </div>
        </div>
      </motion.div>
    </main>
  );
}

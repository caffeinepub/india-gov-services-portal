import { ContactButtons } from "@/components/ContactButtons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/data/services";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  ExternalLink,
  FileText,
} from "lucide-react";
import { motion } from "motion/react";

export function ServiceDetailPage() {
  const { id } = useParams({ from: "/services/$id" });
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <main className="container max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-2xl mb-4">🔍 Service not found</p>
        <Link to="/" className="text-primary hover:underline">
          ← Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="container max-w-3xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          to="/services"
          data-ocid="service_detail.back_link"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft size={16} /> Back to Services
        </Link>

        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="text-5xl">{service.icon}</div>
          <div>
            <Badge variant="secondary" className="mb-1">
              {service.category}
            </Badge>
            <h1 className="font-display text-3xl font-bold">{service.title}</h1>
            <p className="text-muted-foreground mt-1">{service.description}</p>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-secondary rounded-lg p-4 flex items-center gap-3">
            <Clock size={20} className="text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Turnaround</p>
              <p className="font-semibold text-sm">{service.turnaround}</p>
            </div>
          </div>
          <div className="bg-secondary rounded-lg p-4 flex items-center gap-3">
            <ExternalLink size={20} className="text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Official Portal</p>
              <a
                href={service.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sm text-primary hover:underline"
              >
                {service.portal}
              </a>
            </div>
          </div>
        </div>

        {/* Steps */}
        <Card className="mb-6 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CheckCircle size={20} className="text-india-green" /> How to
              Apply
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {service.steps.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {/* Documents */}
        <Card className="mb-8 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText size={20} className="text-india-navy" /> Required
              Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {service.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2 text-sm">
                  <span className="text-india-green mt-0.5">✓</span>
                  {doc}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Need Assistance CTA */}
        <div
          data-ocid="service_detail.assistance_panel"
          className="rounded-2xl p-6 border border-green-200"
          style={{ background: "linear-gradient(135deg, #f0fdf4, #eff6ff)" }}
        >
          <div className="flex items-start gap-3">
            <span className="text-3xl">🤝</span>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1">
                Need Assistance with {service.title}?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Our expert will personally guide you through the entire process,
                help with document preparation, and ensure timely submission.
                Contact us now!
              </p>
              <ContactButtons size="lg" />
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}

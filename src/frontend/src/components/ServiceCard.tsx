import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Service } from "@/data/services";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ContactButtons } from "./ContactButtons";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <Card
      data-ocid={`service.item.${index + 1}`}
      className="flex flex-col shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/60"
    >
      <CardContent className="flex-1 pt-6">
        <div className="text-4xl mb-3">{service.icon}</div>
        <Badge variant="secondary" className="mb-2 text-xs">
          {service.category}
        </Badge>
        <h3 className="font-semibold text-lg text-foreground mb-2 leading-tight">
          {service.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {service.shortDesc}
        </p>
        <div className="flex gap-4 mt-4 text-xs text-muted-foreground">
          <span>⏱ {service.turnaround}</span>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-3 pt-0 pb-4">
        <div className="w-full border-t border-border/50 pt-3">
          <p className="text-xs font-medium text-muted-foreground mb-2">
            Need help with this service?
          </p>
          <ContactButtons size="sm" />
        </div>
        <Link
          to="/services/$id"
          params={{ id: service.id }}
          data-ocid={`service.detail.${index + 1}`}
          className="w-full flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View Details <ArrowRight size={14} />
        </Link>
      </CardFooter>
    </Card>
  );
}

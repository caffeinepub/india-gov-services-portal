import { ServiceCard } from "@/components/ServiceCard";
import { Input } from "@/components/ui/input";
import { categories, services } from "@/data/services";
import { Link } from "@tanstack/react-router";
import { Clock, Headphones, Search, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function HomePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = services.filter((s) => {
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-india-navy to-primary py-16 px-4 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-1.5 flex">
          <div className="flex-1" style={{ backgroundColor: "#FF9933" }} />
          <div className="flex-1 bg-white" />
          <div className="flex-1" style={{ backgroundColor: "#138808" }} />
        </div>
        <div className="container max-w-4xl mx-auto text-center pt-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-4xl">🇮🇳</span>
              <h1 className="font-display text-3xl md:text-5xl font-bold">
                India Gov Services
              </h1>
            </div>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
              Your one-stop portal for Aadhaar, PAN, Passport, Voter ID & all
              essential government document services. Need help? Contact us
              directly!
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                data-ocid="home.search_input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Aadhaar, PAN, Passport…"
                className="pl-12 py-3 text-base bg-white/95 text-foreground border-0 shadow-lg rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-white border-b border-border">
        <div className="container max-w-5xl mx-auto py-6 px-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { icon: <Shield size={20} />, label: "Official Guidance" },
              { icon: <Clock size={20} />, label: "Quick Process" },
              { icon: <Headphones size={20} />, label: "Personal Support" },
            ].map((f) => (
              <div
                key={f.label}
                className="flex flex-col items-center gap-1 text-india-navy"
              >
                {f.icon}
                <span className="text-xs font-medium text-muted-foreground">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category filters */}
      <section className="container max-w-5xl mx-auto px-4 pt-8">
        <div className="flex gap-2 flex-wrap">
          {["All", ...categories].map((cat) => (
            <button
              type="button"
              key={cat}
              data-ocid="home.category.tab"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Services grid */}
      <section className="container max-w-5xl mx-auto px-4 py-8">
        {filtered.length === 0 ? (
          <div
            data-ocid="home.empty_state"
            className="text-center py-16 text-muted-foreground"
          >
            <p className="text-lg">No services found for "{search}"</p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-4 text-primary hover:underline text-sm"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <ServiceCard service={s} index={i} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-india-green/10 to-primary/10 border-y border-border mt-8">
        <div className="container max-w-5xl mx-auto px-4 py-10 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
            Confused about which service you need?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Our expert will guide you through the entire process. Reach out now!
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a
              href="https://wa.me/918169660068"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="home.whatsapp_cta"
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-base shadow-card hover:opacity-90 transition-all"
              style={{ backgroundColor: "#25D366" }}
            >
              💬 Chat on WhatsApp
            </a>
            <a
              href="mailto:yadavalok432006@gmail.com"
              data-ocid="home.gmail_cta"
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-base shadow-card hover:opacity-90 transition-all"
              style={{ backgroundColor: "#EA4335" }}
            >
              ✉️ Send Email
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

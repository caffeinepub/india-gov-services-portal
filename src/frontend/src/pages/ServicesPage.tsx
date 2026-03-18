import { ServiceCard } from "@/components/ServiceCard";
import { Input } from "@/components/ui/input";
import { categories, services } from "@/data/services";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function ServicesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = services.filter((s) => {
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <main className="container max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold mb-2">All Services</h1>
        <p className="text-muted-foreground">
          Browse all available government document services. Need help? Contact
          us anytime.
        </p>
      </div>

      <div className="relative max-w-md mb-6">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          size={18}
        />
        <Input
          data-ocid="services.search_input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search services…"
          className="pl-10"
        />
      </div>

      <div className="flex gap-2 flex-wrap mb-8">
        {["All", ...categories].map((cat) => (
          <button
            type="button"
            key={cat}
            data-ocid="services.category.tab"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div
          data-ocid="services.empty_state"
          className="text-center py-16 text-muted-foreground"
        >
          <p>
            No services found.{" "}
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="text-primary hover:underline"
            >
              Reset filters
            </button>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
            >
              <ServiceCard service={s} index={i} />
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}

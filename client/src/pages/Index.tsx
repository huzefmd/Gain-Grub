import SEO from "@/components/SEO";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import { Link } from "react-router-dom";
import { categories } from "@/data/menu";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Healthy High-Protein Meal Delivery"
        description="Order high-protein meals with full nutrition details. Choose by macros to match your fitness goals."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Gain Grub',
          url: typeof window !== 'undefined' ? window.location.origin : '',
          sameAs: [],
        }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <section className="container py-14">
          <h2 className="text-2xl font-semibold mb-6">Shop by Category</h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((c) => (
              <Link key={c} to={`/menu?cat=${encodeURIComponent(c)}`} className="group rounded-lg border p-6 hover:border-primary">
                <div className="text-lg font-medium group-hover:text-primary">{c}</div>
                <p className="text-sm text-muted-foreground">Explore {c} options</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;

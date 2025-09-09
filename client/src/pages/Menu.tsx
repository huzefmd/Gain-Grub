import SEO from "@/components/SEO";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MenuGrid from "@/components/shop/MenuGrid";
import { useMemo } from "react";

const MenuPage = () => {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const filter = params.get("cat") ?? "All";
  return (
    <div className="min-h-screen flex flex-col">
      <SEO title="Menu" description="Browse our high-protein menu with full macros." path="/menu" />
      <Header />
      <main className="container flex-1 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Menu</h1>
          <div className="text-sm text-muted-foreground">Filter: {filter}</div>
        </div>
        <MenuGrid filter={filter} />
      </main>
      <Footer />
    </div>
  );
};

export default MenuPage;

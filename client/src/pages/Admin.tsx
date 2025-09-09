import SEO from "@/components/SEO";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const AdminPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO title="Admin" description="Manage menu and orders (connect backend to enable)." path="/admin" />
      <Header />
      <main className="container flex-1 py-10">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          To enable real menu and order management with authentication, connect Supabase in Lovable (top right green button) and I'll wire it up.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border p-4">
            <h2 className="font-semibold mb-2">Menu Management</h2>
            <p className="text-sm text-muted-foreground">Add, edit, and delete items. Coming right after backend connection.</p>
          </div>
          <div className="rounded-lg border p-4">
            <h2 className="font-semibold mb-2">Order Management</h2>
            <p className="text-sm text-muted-foreground">View incoming orders and update status (Pending → Preparing → Delivered).</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminPage;

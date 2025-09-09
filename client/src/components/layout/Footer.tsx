const Footer = () => {
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 grid gap-6 md:grid-cols-3">
        <div>
          <h3 className="font-semibold mb-2">Gain Grub</h3>
          <p className="text-sm text-muted-foreground">High-protein meals crafted for your goals.</p>
        </div>
        <div>
          <h4 className="font-medium mb-2">Explore</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="/menu" className="hover:text-primary">Menu</a></li>
            <li><a href="/orders" className="hover:text-primary">Orders</a></li>
            <li><a href="/admin" className="hover:text-primary">Admin</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-2">Contact</h4>
          <p className="text-sm text-muted-foreground">support@gaingrub.com</p>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-6 text-xs text-muted-foreground">© {new Date().getFullYear()} Gain Grub. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;

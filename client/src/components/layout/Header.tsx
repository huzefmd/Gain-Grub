import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { useEffect, useState } from "react";

const Header = () => {
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="src/assets/logo.jpg"
            alt="Gain Grub logo - high-protein meals"
            className="h-9 w-9 rounded-md object-cover shadow-glow"
            loading="eager"
          />
          <span className="font-semibold">Gain Grub</span>
        </Link>

        {/* Navigation */}
        

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link to="/cart">
            <Button variant="secondary" className="relative">
              <ShoppingCart />
              <span className="sr-only">Cart</span>
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Order Now */}
          <Link to="/orders">
            <Button variant="hero">Orders</Button>
          </Link>

          {/* Login / Logout */}
          {isLoggedIn ? (
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <Link to="/login">
              <Button variant="hero">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

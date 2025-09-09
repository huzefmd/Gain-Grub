import heroImg from "@/assets/hero-protein-meals.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

type JWTPayload = {
  email?: string;
  // add other claims if you need them (id, role, etc.)
};

const Hero = () => {
  // Get JWT (assuming stored in localStorage)
  const token = localStorage.getItem("token");
  let formattedName = "Guest";

  if (token) {
    try {
      const decoded = jwtDecode<JWTPayload>(token);
      if (decoded.email) {
        const emailPrefix = decoded.email.split("@")[0];
        // Remove digits and special characters, keep only letters
        const nameOnly = emailPrefix.replace(/[^a-zA-Z]/g, "");
        formattedName = nameOnly.charAt(0).toUpperCase() + nameOnly.slice(1);
      }
    } catch (err) {
      console.error("Invalid token", err);
    }
  }

  return (
    <section
      className="hero-spotlight"
      onMouseMove={(e) => {
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        target.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
    >
      <div className="container grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Welcome, {formattedName}! 👋
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            High-Protein Meals, Full Nutrition Transparency
          </p>
          <p className="mt-1 text-md text-muted-foreground">
            Choose dishes by macros that match your goals. Fresh, fast, and
            delicious.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/menu">
              <Button variant="hero">Browse Menu</Button>
            </Link>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroImg}
            alt="Assortment of high-protein meals and juices"
            className="w-full rounded-xl shadow-glow"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;

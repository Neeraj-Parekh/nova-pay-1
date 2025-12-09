import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", label: "Dashboard", icon: "🏠" },
  { path: "/pay-bill", label: "Pay Bill", icon: "💡" },
  { path: "/transfer", label: "Transfer", icon: "💸" },
  { path: "/buy-gold", label: "Buy Gold", icon: "✨" },
];

const Navigation = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 backdrop-blur-md bg-background/80">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "nav-link flex items-center gap-2 text-sm font-medium",
                  location.pathname === item.path
                    ? "active text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation */}
          <nav className="flex md:hidden items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "p-2 rounded-lg transition-colors text-lg",
                  location.pathname === item.path
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}
                title={item.label}
              >
                {item.icon}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navigation;

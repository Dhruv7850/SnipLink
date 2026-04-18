import { Link, useLocation } from "react-router-dom";
import { Link2, BarChart3, Loader2, LogIn, LogOut, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { to: "/", label: "Home", icon: Link2 },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { user, loading, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      /* cookie may already be cleared */
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <nav className="container mx-auto flex h-14 items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-primary">
          <Link2 className="h-5 w-5" />
          Sniplink
        </Link>

        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
          <ul className="flex gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    pathname === to
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              </li>
            ))}
          </ul>

          {loading ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-muted-foreground" aria-hidden />
          ) : user ? (
            <div className="flex items-center gap-2">
              <span className="hidden max-w-[10rem] truncate text-sm text-muted-foreground sm:inline" title={user.email}>
                {user.name}
              </span>
              <Button variant="outline" size="sm" className="gap-1" onClick={handleLogout}>
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Log out</span>
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="gap-1" asChild>
                <Link to="/login">
                  <LogIn className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sign in</span>
                </Link>
              </Button>
              <Button size="sm" className="gap-1" asChild>
                <Link to="/signup">
                  <UserPlus className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sign up</span>
                </Link>
              </Button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

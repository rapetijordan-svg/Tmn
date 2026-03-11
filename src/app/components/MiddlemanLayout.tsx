import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Target, Wallet, TrendingUp, User } from "lucide-react";

export function MiddlemanLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/app/middleman" },
    { icon: Target, label: "Opportunities", path: "/app/middleman/opportunities" },
    { icon: Wallet, label: "Wallet", path: "/app/middleman/wallet" },
    { icon: TrendingUp, label: "Network", path: "/app/middleman/network" },
    { icon: User, label: "Profile", path: "/app/middleman/profile" },
  ];

  const isActive = (path: string) => {
    if (path === "/app/middleman") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around h-16">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
                    active ? "text-accent" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className={`w-6 h-6 ${active ? "fill-accent/20" : ""}`} />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}

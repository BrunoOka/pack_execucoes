import { Dumbbell, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function Header() {
  const location = useLocation();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-primary shadow-glow">
            <Dumbbell className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              FitTraining
            </span>
            <span className="text-xs text-muted-foreground -mt-1">25 Módulos</span>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          <Link to="/settings">
            <Button
              variant={location.pathname === "/settings" ? "default" : "ghost"}
              size="icon"
              className="relative"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

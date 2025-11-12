import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";
import { Module } from "@/data/modules";
import { Link } from "react-router-dom";

interface ModuleCardProps {
  module: Module;
}

const categoryColors = {
  lower: "bg-primary/10 text-primary border-primary/20",
  upper: "bg-secondary/10 text-secondary border-secondary/20",
  core: "bg-accent/10 text-accent border-accent/20",
  cardio: "bg-primary/10 text-primary border-primary/20",
  full: "bg-gradient-primary text-primary-foreground border-0",
};

const categoryLabels = {
  lower: "Inferior",
  upper: "Superior",
  core: "Core",
  cardio: "Cardio",
  full: "Corpo Inteiro",
};

export function ModuleCard({ module }: ModuleCardProps) {
  return (
    <Link to={`/module/${module.id}`}>
      <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-glow hover:-translate-y-1 cursor-pointer border-border/50">
        <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-semibold text-muted-foreground">
                  Módulo {module.id}
                </span>
                <Badge variant="outline" className={categoryColors[module.category]}>
                  {categoryLabels[module.category]}
                </Badge>
              </div>
              <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                {module.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {module.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <Play className="w-5 h-5 fill-current" />
            </div>
            <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">
              Assistir Aula
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

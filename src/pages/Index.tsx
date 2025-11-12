import { Header } from "@/components/Header";
import { ModuleCard } from "@/components/ModuleCard";
import { modules } from "@/data/modules";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";
import { useState } from "react";

const categories = [
  { value: "all", label: "Todos" },
  { value: "lower", label: "Inferior" },
  { value: "upper", label: "Superior" },
  { value: "core", label: "Core" },
  { value: "cardio", label: "Cardio" },
  { value: "full", label: "Corpo Inteiro" },
];

export default function Index() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredModules = modules.filter((module) => {
    const matchesSearch = module.title.toLowerCase().includes(search.toLowerCase()) ||
                         module.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || module.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryStats = {
    lower: modules.filter(m => m.category === "lower").length,
    upper: modules.filter(m => m.category === "upper").length,
    core: modules.filter(m => m.category === "core").length,
    cardio: modules.filter(m => m.category === "cardio").length,
    full: modules.filter(m => m.category === "full").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="container relative py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold">
              Seu Treino
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                Completo
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              25 módulos de exercícios profissionais para transformar seu corpo
            </p>
            
            {/* Category Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto pt-8">
              <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/10">
                <div className="text-2xl font-bold text-primary">{categoryStats.lower}</div>
                <div className="text-xs text-muted-foreground mt-1">Inferior</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/5 border border-secondary/10">
                <div className="text-2xl font-bold text-secondary">{categoryStats.upper}</div>
                <div className="text-xs text-muted-foreground mt-1">Superior</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/5 border border-accent/10">
                <div className="text-2xl font-bold text-accent">{categoryStats.core}</div>
                <div className="text-xs text-muted-foreground mt-1">Core</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-primary/5 border border-primary/10">
                <div className="text-2xl font-bold text-primary">{categoryStats.cardio}</div>
                <div className="text-xs text-muted-foreground mt-1">Cardio</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-gradient-primary/10 border border-primary/20 md:col-span-1 col-span-2">
                <div className="text-2xl font-bold text-primary">{categoryStats.full}</div>
                <div className="text-xs text-muted-foreground mt-1">Corpo Inteiro</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="container py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar exercício..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.value)}
                className="whitespace-nowrap"
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>

        {filteredModules.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              Nenhum módulo encontrado
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

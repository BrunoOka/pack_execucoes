import { useParams, useNavigate } from "react-router-dom";
import { modules } from "@/data/modules";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Header } from "@/components/Header";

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

export default function ModuleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const module = modules.find((m) => m.id === Number(id));

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Módulo não encontrado</h1>
          <Button onClick={() => navigate("/")}>Voltar</Button>
        </div>
      </div>
    );
  }

  const currentIndex = modules.findIndex((m) => m.id === module.id);
  const previousModule = currentIndex > 0 ? modules[currentIndex - 1] : null;
  const nextModule = currentIndex < modules.length - 1 ? modules[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para Módulos
        </Button>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Video Player */}
          <Card className="overflow-hidden">
            <div className="aspect-video bg-muted flex items-center justify-center relative">
              {module.videoUrl ? (
                <video
                  src={module.videoUrl}
                  controls
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Dumbbell className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <p className="text-muted-foreground">
                    Vídeo será adicionado em breve
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Module Info */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-muted-foreground">
                    Módulo {module.id} de 25
                  </span>
                  <Badge variant="outline" className={categoryColors[module.category]}>
                    {categoryLabels[module.category]}
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {module.title}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {module.description}
                </p>
              </div>
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex gap-4">
            {previousModule ? (
              <Button
                variant="outline"
                onClick={() => navigate(`/module/${previousModule.id}`)}
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Módulo Anterior
              </Button>
            ) : (
              <div className="flex-1" />
            )}
            
            {nextModule ? (
              <Button
                onClick={() => navigate(`/module/${nextModule.id}`)}
                className="flex-1"
              >
                Próximo Módulo
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <div className="flex-1" />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function Dumbbell({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.4 14.4 9.6 9.6" />
      <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
      <path d="m21.5 21.5-1.4-1.4" />
      <path d="M3.9 3.9 2.5 2.5" />
      <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
    </svg>
  );
}

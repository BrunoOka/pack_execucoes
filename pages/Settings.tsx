import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [sound, setSound] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const toggleDarkMode = (checked: boolean) => {
    setDarkMode(checked);
    document.documentElement.classList.toggle("dark", checked);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Configurações
            </h1>
            <p className="text-muted-foreground mt-1">
              Personalize sua experiência de treino
            </p>
          </div>

          {/* Aparência */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Aparência</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {darkMode ? (
                    <Moon className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <Sun className="w-5 h-5 text-muted-foreground" />
                  )}
                  <div>
                    <Label htmlFor="dark-mode" className="font-medium">
                      Modo Escuro
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Ativar tema escuro
                    </p>
                  </div>
                </div>
                <Switch
                  id="dark-mode"
                  checked={darkMode}
                  onCheckedChange={toggleDarkMode}
                />
              </div>
            </div>
          </Card>

          {/* Preferências */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Preferências</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {sound ? (
                    <Volume2 className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-muted-foreground" />
                  )}
                  <div>
                    <Label htmlFor="sound" className="font-medium">
                      Sons
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Ativar efeitos sonoros
                    </p>
                  </div>
                </div>
                <Switch
                  id="sound"
                  checked={sound}
                  onCheckedChange={setSound}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 flex items-center justify-center">
                    🔔
                  </div>
                  <div>
                    <Label htmlFor="notifications" className="font-medium">
                      Notificações
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Receber lembretes de treino
                    </p>
                  </div>
                </div>
                <Switch
                  id="notifications"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
              </div>
            </div>
          </Card>

          {/* Sobre */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Sobre</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <strong className="text-foreground">FitTraining</strong> - Seu programa completo de treinamento
              </p>
              <p>25 módulos de exercícios profissionais</p>
              <p className="text-xs mt-4">Versão 1.0.0</p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

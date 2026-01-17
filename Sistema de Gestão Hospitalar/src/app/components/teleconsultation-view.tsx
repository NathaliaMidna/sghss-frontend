import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { ArrowLeft, Video, Mic, MicOff, VideoOff, PhoneOff, MessageSquare } from "lucide-react";

export function TeleconsultationView() {
  const navigate = useNavigate();
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleEndCall = () => {
    if (confirm("Deseja encerrar a teleconsulta?")) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/dashboard")}
              className="text-gray-300 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Sair
            </Button>
            <div className="flex items-center gap-2 text-white">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm">Em chamada - {formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-5xl space-y-4">
          {/* Simulation Notice */}
          <div className="bg-yellow-900/50 border border-yellow-700 rounded-lg p-4 text-center">
            <p className="text-yellow-200 text-sm">
              ⚠️ Esta é uma simulação de teleconsulta. Nenhuma conexão real está sendo estabelecida.
            </p>
          </div>

          {/* Video Area */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Doctor's Video */}
            <Card className="lg:col-span-3 bg-gray-800 border-gray-700 aspect-video flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-purple-900/30" />
              <div className="relative z-10 text-center text-white">
                <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">AS</span>
                </div>
                <h3 className="text-xl mb-1">Dr. Ana Silva</h3>
                <p className="text-sm text-gray-400">Cardiologia</p>
              </div>
              <div className="absolute bottom-4 left-4 bg-gray-900/80 px-3 py-2 rounded-lg">
                <p className="text-white text-sm">Dra. Ana Silva</p>
              </div>
            </Card>

            {/* Patient's Video (Small) */}
            <Card className="lg:col-span-1 bg-gray-800 border-gray-700 aspect-video flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900" />
              {isVideoOn ? (
                <div className="relative z-10 text-center text-white">
                  <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-xl">Você</span>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 text-center text-white">
                  <VideoOff className="w-12 h-12 mb-2 mx-auto opacity-50" />
                  <p className="text-sm opacity-50">Câmera desligada</p>
                </div>
              )}
              <div className="absolute bottom-2 left-2 bg-gray-900/80 px-2 py-1 rounded text-xs text-white">
                Você
              </div>
            </Card>
          </div>

          {/* Controls */}
          <Card className="bg-gray-800 border-gray-700 p-6">
            <div className="flex items-center justify-center gap-4">
              <Button
                size="lg"
                variant={isMicOn ? "outline" : "destructive"}
                onClick={() => setIsMicOn(!isMicOn)}
                className={isMicOn ? "border-gray-600 hover:bg-gray-700" : ""}
              >
                {isMicOn ? (
                  <Mic className="w-5 h-5 mr-2" />
                ) : (
                  <MicOff className="w-5 h-5 mr-2" />
                )}
                {isMicOn ? "Microfone" : "Sem áudio"}
              </Button>

              <Button
                size="lg"
                variant={isVideoOn ? "outline" : "destructive"}
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={isVideoOn ? "border-gray-600 hover:bg-gray-700" : ""}
              >
                {isVideoOn ? (
                  <Video className="w-5 h-5 mr-2" />
                ) : (
                  <VideoOff className="w-5 h-5 mr-2" />
                )}
                {isVideoOn ? "Câmera" : "Sem vídeo"}
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-gray-600 hover:bg-gray-700"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Chat
              </Button>

              <Button
                size="lg"
                variant="destructive"
                onClick={handleEndCall}
                className="bg-red-600 hover:bg-red-700"
              >
                <PhoneOff className="w-5 h-5 mr-2" />
                Encerrar Chamada
              </Button>
            </div>
          </Card>

          {/* Info Card */}
          <Card className="bg-gray-800 border-gray-700 p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Video className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-white mb-1">Teleconsulta em andamento</h4>
                <p className="text-sm text-gray-400">
                  Certifique-se de estar em um ambiente tranquilo e com boa conexão de internet.
                  Se houver problemas técnicos, entre em contato com o suporte.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

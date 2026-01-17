import { useNavigate } from "react-router-dom";
import { Button } from "@/app/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/app/components/ui/card";
import { Calendar, Clock, User, LogOut, FileText, Video } from "lucide-react";

const mockNextAppointment = {
  id: 1,
  doctor: "Dr. Ana Silva",
  specialty: "Cardiologia",
  date: "25/01/2026",
  time: "14:30",
};

const mockUpcomingAppointments = [
  {
    id: 2,
    doctor: "Dr. Carlos Santos",
    specialty: "Clínico Geral",
    date: "30/01/2026",
    time: "10:00",
  },
  {
    id: 3,
    doctor: "Dra. Mariana Costa",
    specialty: "Dermatologia",
    date: "05/02/2026",
    time: "15:00",
  },
];

export function PatientDashboard() {
  const navigate = useNavigate();

  const handleCancelAppointment = (id: number) => {
    alert(`Consulta ${id} cancelada com sucesso`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg text-gray-900">João Silva</h2>
                <p className="text-sm text-gray-600">Paciente</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="text-gray-600 hover:text-gray-900"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl text-gray-900 mb-6">Meu Painel</h1>

        {/* Next Appointment Card */}
        <Card className="mb-6 border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle>Próxima Consulta</CardTitle>
            <CardDescription>Não esqueça do seu compromisso</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-lg text-gray-900">{mockNextAppointment.doctor}</p>
                  <p className="text-sm text-gray-600">{mockNextAppointment.specialty}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{mockNextAppointment.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{mockNextAppointment.time}</span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-primary border-primary hover:bg-primary/10"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Teleconsulta
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Button
            onClick={() => navigate("/agendar")}
            className="h-auto py-6 bg-primary hover:bg-primary/90"
          >
            <div className="flex flex-col items-center gap-2">
              <Calendar className="w-6 h-6" />
              <span>Agendar Consulta</span>
            </div>
          </Button>

          <Button
            onClick={() => navigate("/consultas")}
            variant="outline"
            className="h-auto py-6 border-gray-300 hover:bg-gray-50"
          >
            <div className="flex flex-col items-center gap-2">
              <FileText className="w-6 h-6" />
              <span>Minhas Consultas</span>
            </div>
          </Button>

          <Button
            onClick={() => navigate("/teleconsulta")}
            variant="outline"
            className="h-auto py-6 border-gray-300 hover:bg-gray-50"
          >
            <div className="flex flex-col items-center gap-2">
              <Video className="w-6 h-6" />
              <span>Teleconsulta</span>
            </div>
          </Button>
        </div>

        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle>Próximas Consultas</CardTitle>
            <CardDescription>Consultas agendadas para os próximos dias</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockUpcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="space-y-1">
                    <p className="text-gray-900">{appointment.doctor}</p>
                    <p className="text-sm text-gray-600">{appointment.specialty}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{appointment.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{appointment.time}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCancelAppointment(appointment.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    Cancelar
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import { Button } from "@/app/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { ArrowLeft, Calendar, Clock, User, CheckCircle, XCircle, Clock as ClockIcon } from "lucide-react";

const mockAppointments = [
  {
    id: 1,
    doctor: "Dr. Ana Silva",
    specialty: "Cardiologia",
    date: "25/01/2026",
    time: "14:30",
    status: "agendada",
  },
  {
    id: 2,
    doctor: "Dr. Carlos Santos",
    specialty: "Clínico Geral",
    date: "30/01/2026",
    time: "10:00",
    status: "agendada",
  },
  {
    id: 3,
    doctor: "Dra. Mariana Costa",
    specialty: "Dermatologia",
    date: "05/02/2026",
    time: "15:00",
    status: "agendada",
  },
  {
    id: 4,
    doctor: "Dr. Pedro Costa",
    specialty: "Cardiologia",
    date: "15/01/2026",
    time: "09:00",
    status: "concluida",
  },
  {
    id: 5,
    doctor: "Dr. Lucas Oliveira",
    specialty: "Ortopedia",
    date: "10/01/2026",
    time: "16:30",
    status: "concluida",
  },
  {
    id: 6,
    doctor: "Dra. Fernanda Alves",
    specialty: "Pediatria",
    date: "05/01/2026",
    time: "11:00",
    status: "cancelada",
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "agendada":
      return (
        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
          <ClockIcon className="w-3 h-3 mr-1" />
          Agendada
        </Badge>
      );
    case "concluida":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          <CheckCircle className="w-3 h-3 mr-1" />
          Concluída
        </Badge>
      );
    case "cancelada":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          <XCircle className="w-3 h-3 mr-1" />
          Cancelada
        </Badge>
      );
    default:
      return null;
  }
};

const AppointmentCard = ({ appointment }: { appointment: typeof mockAppointments[0] }) => (
  <Card className="hover:shadow-md transition-shadow">
    <CardContent className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg text-gray-900">{appointment.doctor}</h3>
            {getStatusBadge(appointment.status)}
          </div>
          <p className="text-sm text-gray-600">{appointment.specialty}</p>
        </div>
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
          <User className="w-6 h-6 text-gray-600" />
        </div>
      </div>

      <div className="flex items-center gap-6 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>{appointment.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>{appointment.time}</span>
        </div>
      </div>

      {appointment.status === "agendada" && (
        <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            Reagendar
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            Cancelar
          </Button>
        </div>
      )}
    </CardContent>
  </Card>
);

export function AppointmentsList() {
  const navigate = useNavigate();

  const upcomingAppointments = mockAppointments.filter((a) => a.status === "agendada");
  const pastAppointments = mockAppointments.filter(
    (a) => a.status === "concluida" || a.status === "cancelada"
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/dashboard")}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl text-gray-900">Minhas Consultas</h1>
            <p className="text-sm text-gray-600 mt-1">
              Acompanhe suas consultas agendadas e histórico
            </p>
          </div>
          <Button
            onClick={() => navigate("/agendar")}
            className="bg-primary hover:bg-primary/90"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Nova Consulta
          </Button>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="upcoming">
              Próximas ({upcomingAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="past">
              Histórico ({pastAppointments.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg text-gray-900 mb-2">Nenhuma consulta agendada</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Agende uma consulta para começar
                  </p>
                  <Button
                    onClick={() => navigate("/agendar")}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Agendar Consulta
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastAppointments.length > 0 ? (
              pastAppointments.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg text-gray-900 mb-2">Nenhum histórico disponível</h3>
                  <p className="text-sm text-gray-600">
                    Suas consultas anteriores aparecerão aqui
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/app/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/app/components/ui/card";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const specialties = [
  { value: "cardiologia", label: "Cardiologia" },
  { value: "dermatologia", label: "Dermatologia" },
  { value: "clinico-geral", label: "Clínico Geral" },
  { value: "ortopedia", label: "Ortopedia" },
  { value: "pediatria", label: "Pediatria" },
];

const doctors = {
  cardiologia: [
    { value: "ana-silva", label: "Dr. Ana Silva" },
    { value: "pedro-costa", label: "Dr. Pedro Costa" },
  ],
  dermatologia: [
    { value: "mariana-costa", label: "Dra. Mariana Costa" },
    { value: "julia-santos", label: "Dra. Júlia Santos" },
  ],
  "clinico-geral": [
    { value: "carlos-santos", label: "Dr. Carlos Santos" },
    { value: "rafael-lima", label: "Dr. Rafael Lima" },
  ],
  ortopedia: [
    { value: "lucas-oliveira", label: "Dr. Lucas Oliveira" },
  ],
  pediatria: [
    { value: "fernanda-alves", label: "Dra. Fernanda Alves" },
  ],
};

const availableDates = [
  { value: "2026-01-20", label: "20/01/2026 - Segunda-feira" },
  { value: "2026-01-22", label: "22/01/2026 - Quarta-feira" },
  { value: "2026-01-24", label: "24/01/2026 - Sexta-feira" },
  { value: "2026-01-27", label: "27/01/2026 - Segunda-feira" },
];

const availableTimes = [
  { value: "09:00", label: "09:00" },
  { value: "10:00", label: "10:00" },
  { value: "11:00", label: "11:00" },
  { value: "14:00", label: "14:00" },
  { value: "15:00", label: "15:00" },
  { value: "16:00", label: "16:00" },
];

export function AppointmentScheduling() {
  const navigate = useNavigate();
  const [specialty, setSpecialty] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const availableDoctors = specialty ? doctors[specialty as keyof typeof doctors] || [] : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!specialty || !doctor || !date || !time) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }

    setShowSuccess(true);
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl text-gray-900 mb-2">Consulta Agendada!</h2>
          <p className="text-gray-600 mb-6">
            Sua consulta foi agendada com sucesso. Você receberá uma confirmação por e-mail.
          </p>
          <Button onClick={() => navigate("/dashboard")} className="bg-primary hover:bg-primary/90">
            Voltar ao Painel
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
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

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl text-gray-900 mb-6">Agendar Consulta</h1>

        <Card>
          <CardHeader>
            <CardTitle>Nova Consulta</CardTitle>
            <CardDescription>
              Preencha os dados abaixo para agendar sua consulta
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="specialty">Especialidade</Label>
                <Select value={specialty} onValueChange={setSpecialty}>
                  <SelectTrigger id="specialty">
                    <SelectValue placeholder="Selecione a especialidade" />
                  </SelectTrigger>
                  <SelectContent>
                    {specialties.map((spec) => (
                      <SelectItem key={spec.value} value={spec.value}>
                        {spec.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {specialty && (
                <div className="space-y-2">
                  <Label htmlFor="doctor">Profissional de Saúde</Label>
                  <Select value={doctor} onValueChange={setDoctor}>
                    <SelectTrigger id="doctor">
                      <SelectValue placeholder="Selecione o profissional" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableDoctors.map((doc) => (
                        <SelectItem key={doc.value} value={doc.value}>
                          {doc.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {doctor && (
                <div className="space-y-2">
                  <Label htmlFor="date">Data</Label>
                  <Select value={date} onValueChange={setDate}>
                    <SelectTrigger id="date">
                      <SelectValue placeholder="Selecione a data" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableDates.map((d) => (
                        <SelectItem key={d.value} value={d.value}>
                          {d.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {date && (
                <div className="space-y-2">
                  <Label htmlFor="time">Horário</Label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger id="time">
                      <SelectValue placeholder="Selecione o horário" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTimes.map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                          {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90"
                  disabled={!specialty || !doctor || !date || !time}
                >
                  Confirmar Agendamento
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

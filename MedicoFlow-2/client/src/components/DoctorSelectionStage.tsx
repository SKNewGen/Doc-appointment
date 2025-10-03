import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  initials: string;
}

interface DoctorSelectionStageProps {
  selectedDoctor: string;
  onSelect: (doctorId: string) => void;
}

const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. S Chandrakanth Reddy",
    specialty: "M.D. Paediatrics",
    initials: "SR",
  },
];

export default function DoctorSelectionStage({
  selectedDoctor,
  onSelect,
}: DoctorSelectionStageProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground" data-testid="text-stage-title">
          Select Your Doctor
        </h2>
        <p className="text-sm text-muted-foreground mt-2">
          Choose a doctor for your consultation
        </p>
      </div>

      <div className="flex justify-center">
        {doctors.map((doctor) => (
          <Card
            key={doctor.id}
            className={`p-6 cursor-pointer transition-all hover-elevate max-w-md w-full ${
              selectedDoctor === doctor.id
                ? "border-2 border-primary bg-primary/5"
                : "border-2 border-transparent"
            }`}
            onClick={() => onSelect(doctor.id)}
            data-testid={`card-doctor-${doctor.id}`}
          >
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12">
                <AvatarFallback className="bg-primary/10 text-primary font-medium">
                  {doctor.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-base font-medium text-foreground">
                  {doctor.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {doctor.specialty}
                </p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  selectedDoctor === doctor.id
                    ? "border-primary bg-primary"
                    : "border-border"
                }`}
              >
                {selectedDoctor === doctor.id && (
                  <div className="w-2.5 h-2.5 rounded-full bg-white" />
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

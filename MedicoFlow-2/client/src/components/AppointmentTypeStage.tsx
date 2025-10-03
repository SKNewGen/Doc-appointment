import { FileText, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

interface AppointmentTypeStageProps {
  selectedType: string;
  onSelect: (type: string) => void;
}

const appointmentTypes = [
  {
    id: "initial",
    label: "Initial Consultation",
    description: "First time visit with the doctor",
    icon: FileText,
  },
  {
    id: "followup",
    label: "Follow-up",
    description: "Follow-up visit for ongoing treatment",
    icon: Clock,
  },
];

export default function AppointmentTypeStage({
  selectedType,
  onSelect,
}: AppointmentTypeStageProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground" data-testid="text-stage-title">
          Select Appointment Type
        </h2>
        <p className="text-sm text-muted-foreground mt-2">
          Choose the type of consultation you need
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {appointmentTypes.map((type) => {
          const Icon = type.icon;
          return (
            <Card
              key={type.id}
              className={`p-6 cursor-pointer transition-all hover-elevate ${
                selectedType === type.id
                  ? "border-2 border-primary bg-primary/5"
                  : "border-2 border-transparent"
              }`}
              onClick={() => onSelect(type.id)}
              data-testid={`card-appointment-${type.id}`}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-medium text-foreground">
                    {type.label}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {type.description}
                  </p>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedType === type.id
                      ? "border-primary bg-primary"
                      : "border-border"
                  }`}
                >
                  {selectedType === type.id && (
                    <div className="w-2.5 h-2.5 rounded-full bg-white" />
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

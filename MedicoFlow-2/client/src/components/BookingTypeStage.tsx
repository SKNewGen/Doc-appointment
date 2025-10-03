import { User } from "lucide-react";
import { Card } from "@/components/ui/card";

interface BookingTypeStageProps {
  selectedType: string;
  onSelect: (type: string) => void;
}

export default function BookingTypeStage({
  selectedType,
  onSelect,
}: BookingTypeStageProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground" data-testid="text-stage-title">
          Who is this appointment for?
        </h2>
        <p className="text-sm text-muted-foreground mt-2">
          Select the booking type to continue
        </p>
      </div>

      <Card
        className={`p-6 cursor-pointer transition-all hover-elevate ${
          selectedType === "myself"
            ? "border-2 border-primary bg-primary/5"
            : "border-2 border-transparent"
        }`}
        onClick={() => onSelect("myself")}
        data-testid="card-booking-type-myself"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-medium text-foreground">For Myself</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Book an appointment for yourself
            </p>
          </div>
          <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              selectedType === "myself"
                ? "border-primary bg-primary"
                : "border-border"
            }`}
          >
            {selectedType === "myself" && (
              <div className="w-2.5 h-2.5 rounded-full bg-white" />
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";

interface ConfirmationData {
  bookingType: string;
  appointmentType: string;
  doctor: string;
  name: string;
  gender: string;
  age: string;
  whatsapp: string;
  date: Date | undefined;
  time: string;
  reason: string;
}

interface ConfirmationStageProps {
  data: ConfirmationData;
}

export default function ConfirmationStage({ data }: ConfirmationStageProps) {
  const appointmentTypeLabel =
    data.appointmentType === "initial" ? "Initial Consultation" : "Follow-up";

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground" data-testid="text-stage-title">
          Appointment Summary
        </h2>
        <p className="text-sm text-muted-foreground mt-2">
          Please review your appointment details
        </p>
      </div>

      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">
              Appointment Information
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Booking Type:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-booking-type">
                  For Myself
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Appointment Type:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-appointment-type">
                  {appointmentTypeLabel}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Doctor:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-doctor">
                  {data.doctor}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">
              Patient Details
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Patient Name:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-name">
                  {data.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Gender:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-gender">
                  {data.gender}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Age:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-age">
                  {data.age}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Contact:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-contact">
                  {data.whatsapp}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">
              Schedule
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Date:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-date">
                  {data.date ? format(data.date, "dd MMM yyyy") : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Time:</span>
                <span className="text-sm font-medium text-foreground" data-testid="text-summary-time">
                  {data.time}
                </span>
              </div>
            </div>
          </div>

          {data.reason && (
            <>
              <Separator />
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                  Reason for Appointment
                </h3>
                <p className="text-sm text-foreground" data-testid="text-summary-reason">
                  {data.reason}
                </p>
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}

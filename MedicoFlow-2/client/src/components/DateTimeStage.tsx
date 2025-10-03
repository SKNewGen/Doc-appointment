import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

interface DateTimeDetails {
  date: Date | undefined;
  time: string;
  reason: string;
}

interface DateTimeStageProps {
  details: DateTimeDetails;
  onChange: (details: DateTimeDetails) => void;
}

const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  
];

export default function DateTimeStage({
  details,
  onChange,
}: DateTimeStageProps) {
  const handleChange = (field: keyof DateTimeDetails, value: any) => {
    onChange({ ...details, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground" data-testid="text-stage-title">
          Select Date & Time
        </h2>
        <p className="text-sm text-muted-foreground mt-2">
          Choose your preferred appointment schedule
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label className="text-sm font-medium">
            Appointment Date <span className="text-destructive">*</span>
          </Label>
          <div className="flex justify-center">
            <Card className="p-4 inline-block">
              <Calendar
                mode="single"
                selected={details.date}
                onSelect={(date) => handleChange("date", date)}
                disabled={(date) => date < new Date()}
                className="rounded-md"
                data-testid="calendar-date"
              />
            </Card>
          </div>
          {details.date && (
            <div className="flex items-center justify-center gap-2 text-sm text-foreground font-medium mt-2 bg-primary/5 p-3 rounded-md">
              <CalendarIcon className="w-4 h-4 text-primary" />
              <span data-testid="text-selected-date">
                {format(details.date, "EEEE, MMMM d, yyyy")}
              </span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">
            Appointment Time <span className="text-destructive">*</span>
          </Label>
          <div className="grid grid-cols-4 gap-3">
            {timeSlots.map((slot) => (
              <Button
                key={slot}
                variant={details.time === slot ? "default" : "outline"}
                className="h-12"
                onClick={() => handleChange("time", slot)}
                data-testid={`button-time-${slot.replace(/[:\s]/g, '-').toLowerCase()}`}
              >
                {slot}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reason" className="text-sm font-medium">
            Reason for Appointment <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="reason"
            placeholder="Please describe the reason for your appointment..."
            value={details.reason}
            onChange={(e) => handleChange("reason", e.target.value)}
            className="min-h-32 resize-none"
            data-testid="textarea-reason"
          />
          <p className="text-xs text-muted-foreground">
            {details.reason.length} characters
          </p>
        </div>
      </div>
    </div>
  );
}

import { CheckCircle2, Copy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface ConfirmationMessageProps {
  appointmentId: string;
}

export default function ConfirmationMessage({
  appointmentId,
}: ConfirmationMessageProps) {
  const { toast } = useToast();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(appointmentId);
    toast({
      title: "Copied!",
      description: "Appointment ID copied to clipboard",
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-chart-2/10 mb-4">
          <CheckCircle2 className="w-8 h-8 text-chart-2" data-testid="icon-success" />
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2" data-testid="text-confirmation-title">
          Appointment Confirmed!
        </h2>
        <p className="text-sm text-muted-foreground">
          Your appointment has been successfully booked
        </p>
      </div>

      <Card className="p-6 bg-primary/5 border-primary/20">
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">Your Appointment ID</p>
          <div className="flex items-center justify-center gap-2">
            <code className="text-lg font-mono font-semibold text-primary" data-testid="text-appointment-id">
              {appointmentId}
            </code>
            <Button
              size="icon"
              variant="ghost"
              onClick={copyToClipboard}
              className="h-8 w-8"
              data-testid="button-copy-id"
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Please save this ID for your records
          </p>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-sm font-medium text-foreground mb-3">What's Next?</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex gap-2">
            <span className="text-primary">•</span>
            <span>You will receive a confirmation message on WhatsApp</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary">•</span>
            <span>Please arrive 10 minutes before your appointment time</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary">•</span>
            <span>Bring your appointment ID and any relevant medical records</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}

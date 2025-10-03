import ConfirmationMessage from '../ConfirmationMessage';
import { Toaster } from "@/components/ui/toaster";

export default function ConfirmationMessageExample() {
  return (
    <>
      <ConfirmationMessage appointmentId="APT-2025-001234" />
      <Toaster />
    </>
  );
}

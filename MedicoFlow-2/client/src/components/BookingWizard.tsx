import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProgressBar from "./ProgressBar";
import BookingTypeStage from "./BookingTypeStage";
import AppointmentTypeStage from "./AppointmentTypeStage";
import DoctorSelectionStage from "./DoctorSelectionStage";
import PersonalDetailsStage from "./PersonalDetailsStage";
import DateTimeStage from "./DateTimeStage";
import ConfirmationStage from "./ConfirmationStage";
import ConfirmationMessage from "./ConfirmationMessage";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";

const TOTAL_STAGES = 6;

const doctors = [
  { id: "1", name: "Dr. S Chandrakanth Reddy" },
];

export default function BookingWizard() {
  const { toast } = useToast();
  const [currentStage, setCurrentStage] = useState(1);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [appointmentId, setAppointmentId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [bookingType, setBookingType] = useState("myself");
  const [appointmentType, setAppointmentType] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [personalDetails, setPersonalDetails] = useState({
    name: "",
    age: "",
    gender: "",
    whatsapp: "",
  });
  const [dateTimeDetails, setDateTimeDetails] = useState({
    date: undefined as Date | undefined,
    time: "",
    reason: "",
  });

  const canProceed = () => {
    switch (currentStage) {
      case 1:
        return bookingType !== "";
      case 2:
        return appointmentType !== "";
      case 3:
        return selectedDoctor !== "";
      case 4:
        return (
          personalDetails.name &&
          personalDetails.age &&
          personalDetails.gender &&
          personalDetails.whatsapp.length === 10
        );
      case 5:
        return (
          dateTimeDetails.date &&
          dateTimeDetails.time &&
          dateTimeDetails.reason
        );
      case 6:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canProceed() && currentStage < TOTAL_STAGES) {
      setCurrentStage(currentStage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStage > 1) {
      setCurrentStage(currentStage - 1);
    }
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    
    try {
      const doctorName = doctors.find((d) => d.id === selectedDoctor)?.name || "";
      
      const { data, error } = await supabase
        .from('appointments')
        .insert([
          {
            booking_for: bookingType,
            appointment_type: appointmentType,
            doctor_id: selectedDoctor,
            doctor_name: doctorName,
            name: personalDetails.name,
            age: parseInt(personalDetails.age),
            gender: personalDetails.gender,
            phone: personalDetails.whatsapp,
            date: dateTimeDetails.date?.toISOString().split('T')[0],
            time: dateTimeDetails.time,
            notes: dateTimeDetails.reason,
          }
        ])
        .select();

      if (error) {
        throw error;
      }

      const generatedId = data?.[0]?.id?.slice(-6) || Math.random().toString().slice(-6);
      setAppointmentId(generatedId);
      setIsConfirmed(true);
    } catch (error) {
      console.error('Error creating appointment:', error);
      toast({
        title: "Error",
        description: "Failed to confirm appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDoctorName = () => {
    return doctors.find((d) => d.id === selectedDoctor)?.name || "";
  };

  if (isConfirmed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl p-8">
          <ConfirmationMessage appointmentId={appointmentId} />
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl min-h-[600px] flex flex-col">
        <div className="p-8 flex-1 flex flex-col">
          <ProgressBar currentStage={currentStage} totalStages={TOTAL_STAGES} />

          <div className="flex-1">
            {currentStage === 1 && (
              <BookingTypeStage
                selectedType={bookingType}
                onSelect={setBookingType}
              />
            )}
            {currentStage === 2 && (
              <AppointmentTypeStage
                selectedType={appointmentType}
                onSelect={setAppointmentType}
              />
            )}
            {currentStage === 3 && (
              <DoctorSelectionStage
                selectedDoctor={selectedDoctor}
                onSelect={setSelectedDoctor}
              />
            )}
            {currentStage === 4 && (
              <PersonalDetailsStage
                details={personalDetails}
                onChange={setPersonalDetails}
              />
            )}
            {currentStage === 5 && (
              <DateTimeStage
                details={dateTimeDetails}
                onChange={setDateTimeDetails}
              />
            )}
            {currentStage === 6 && (
              <ConfirmationStage
                data={{
                  bookingType,
                  appointmentType,
                  doctor: getDoctorName(),
                  name: personalDetails.name,
                  gender: personalDetails.gender,
                  age: personalDetails.age,
                  whatsapp: personalDetails.whatsapp,
                  date: dateTimeDetails.date,
                  time: dateTimeDetails.time,
                  reason: dateTimeDetails.reason,
                }}
              />
            )}
          </div>

          <div className="flex items-center justify-between pt-8 border-t mt-8 gap-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStage === 1}
              data-testid="button-previous"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {currentStage < TOTAL_STAGES ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                data-testid="button-next"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleConfirmBooking}
                disabled={!canProceed() || isSubmitting}
                data-testid="button-confirm-booking"
              >
                {isSubmitting ? "Confirming..." : "Confirm Booking"}
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

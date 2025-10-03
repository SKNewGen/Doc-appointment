import ConfirmationStage from '../ConfirmationStage';

export default function ConfirmationStageExample() {
  const sampleData = {
    bookingType: 'myself',
    appointmentType: 'initial',
    doctor: 'Dr Pranavi Reddy',
    name: 'John Doe',
    gender: 'Male',
    age: '35',
    whatsapp: '+1234567890',
    date: new Date('2025-10-13'),
    time: '9:00 AM',
    reason: 'General checkup and consultation'
  };
  return <ConfirmationStage data={sampleData} />;
}

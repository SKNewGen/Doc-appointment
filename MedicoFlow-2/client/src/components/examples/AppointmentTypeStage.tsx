import { useState } from 'react';
import AppointmentTypeStage from '../AppointmentTypeStage';

export default function AppointmentTypeStageExample() {
  const [selected, setSelected] = useState('initial');
  return <AppointmentTypeStage selectedType={selected} onSelect={setSelected} />;
}

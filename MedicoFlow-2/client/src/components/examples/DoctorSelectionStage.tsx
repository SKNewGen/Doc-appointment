import { useState } from 'react';
import DoctorSelectionStage from '../DoctorSelectionStage';

export default function DoctorSelectionStageExample() {
  const [selected, setSelected] = useState('1');
  return <DoctorSelectionStage selectedDoctor={selected} onSelect={setSelected} />;
}

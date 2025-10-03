import { useState } from 'react';
import PersonalDetailsStage from '../PersonalDetailsStage';

export default function PersonalDetailsStageExample() {
  const [details, setDetails] = useState({
    name: '',
    age: '',
    gender: '',
    whatsapp: ''
  });
  return <PersonalDetailsStage details={details} onChange={setDetails} />;
}

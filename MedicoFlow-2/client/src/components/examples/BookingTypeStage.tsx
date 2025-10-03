import { useState } from 'react';
import BookingTypeStage from '../BookingTypeStage';

export default function BookingTypeStageExample() {
  const [selected, setSelected] = useState('myself');
  return <BookingTypeStage selectedType={selected} onSelect={setSelected} />;
}

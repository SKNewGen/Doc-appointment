import { useState } from 'react';
import DateTimeStage from '../DateTimeStage';

export default function DateTimeStageExample() {
  const [details, setDetails] = useState<{
    date: Date | undefined;
    time: string;
    reason: string;
  }>({
    date: undefined,
    time: '',
    reason: ''
  });
  return <DateTimeStage details={details} onChange={setDetails} />;
}

import { Suspense } from 'react';
import PsychologistsPage from './PsychologistsPage';
import Loader from '../components/common/Loader/Loader';

export default function PsychologistsPageWrapper() {
  return (
    <Suspense fallback={<Loader />}>
      <PsychologistsPage />
    </Suspense>
  );
}

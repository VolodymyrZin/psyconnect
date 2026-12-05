import { Metadata } from 'next';
import css from './Loading.module.css';
import Loader from '../components/common/Loader/Loader';

export const metadata: Metadata = {
  title: 'Loading - Psyconnect',
  openGraph: {
    title: 'Loading - Psyconnect',
  },
};

export default function Loading() {
  return (
    <div className={css.wrapper}>
      <Loader />
    </div>
  );
}

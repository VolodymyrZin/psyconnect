import Link from 'next/link';
import { Metadata } from 'next';

import css from './NotFound.module.css';

export const metadata: Metadata = {
  title: 'Page not found | PsyConnect',
  openGraph: {
    title: 'Page not found | PsyConnect',
  },
};

export default function NotFound() {
  return (
    <div className={`container ${css.wrapper}`}>
      <h2>Page not found</h2>
      <Link href="/" className={css.link}>
        Come back to main
      </Link>
    </div>
  );
}

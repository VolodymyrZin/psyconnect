'use client';

import { useEffect } from 'react';
import css from './Error.module.css';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={`container ${css.wrapper}`}>
      <h2 className={css.title}>Something went wrong!</h2>
      <button type="button" onClick={reset} className={css.button}>
        Try again
      </button>
    </div>
  );
}

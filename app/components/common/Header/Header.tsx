'use client';
import { useModalStore } from '@/app/store/modalStore';
import Logo from '../Logo/Logo';
import css from './Header.module.css';
import Link from 'next/link';
export default function Header() {
  const openRegistration = useModalStore(state => state.openRegistration);
  const openLogin = useModalStore(state => state.openLogin);
  return (
    <header className={`container ${css.headerContainer}`}>
      <Logo variant="header" />
      <nav className={css.navMain} aria-label="Main navigation">
        <ul className={css.navList}>
          <li>
            <Link href="/" className={css.navHomeLink}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/psychologists" className={css.navPsyLink}>
              Psychologists
            </Link>
          </li>
        </ul>
      </nav>
      <nav className={css.navAccount} aria-label="Account navigation">
        <ul className={css.navAccountList}>
          <li>
            <button type="button" onClick={openLogin} className={css.loginLink}>
              Log In
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={openRegistration}
              className={css.registerLink}
            >
              Sign Up
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

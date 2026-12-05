'use client';
import { useModalStore } from '@/app/store/modalStore';
import Logo from '../Logo/Logo';
import css from './Header.module.css';
import Link from 'next/link';
import Image from 'next/image';
import { useAuthStore } from '@/app/store/authStore';
import { IconHeartFilled } from '@tabler/icons-react';
import { logout } from '@/app/lib/api/auth';
import { useFavoriteStore } from '@/app/store/favoritesStore';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';
type ActiveLink = '/' | '/psychologists' | '/favorites';
export default function Header() {
  const [activeLink, setActiveLink] = useState<ActiveLink>('/');
  const user = useAuthStore(state => state.user);
  const isLoading = useAuthStore(state => state.isLoading);
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const clearUser = useAuthStore(state => state.clearUser);

  const openRegistration = useModalStore(state => state.openRegistration);
  const openLogin = useModalStore(state => state.openLogin);
  const clearFavorites = useFavoriteStore(state => state.clearFavorites);
  const router = useRouter();
  const pathname = usePathname();
  const handleLogout = async () => {
    try {
      await logout();
      clearUser();
      clearFavorites();
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <header className={`container ${css.headerContainer}`}>
      <Logo variant="header" />
      <nav className={css.navMain} aria-label="Main navigation">
        <ul className={css.navList}>
          <li className={css.navItem}>
            <Link
              href="/"
              className={`${css.navHomeLink} ${pathname === '/' ? css.active : ''}`}
            >
              Home
            </Link>
          </li>
          <li className={css.navItem}>
            <Link
              href="/psychologists"
              className={`${css.navPsyLink} ${pathname === '/psychologists' ? css.active : ''}`}
            >
              Psychologists
            </Link>
          </li>
          {!isLoading && isLoggedIn && user && (
            <li className={css.navItem}>
              <Link
                href="/favorites"
                className={`${css.navFavLink} ${pathname === '/favorites' ? css.active : ''}`}
              >
                Favorites
              </Link>
              <IconHeartFilled
                size={16}
                className={`${css.heart} ${pathname === '/favorites' ? css.activeIcon : ''}`}
              />
            </li>
          )}
        </ul>
      </nav>
      <nav className={css.navAccount} aria-label="Account navigation">
        {!isLoading && isLoggedIn && user ? (
          <ul className={css.navAccountListAuth}>
            <li className={css.navAccountItem}>
              <p className={css.name}>
                Welcome, <span>{user.name}</span>
              </p>
            </li>
            <li className={css.navAccountItem}>
              <Image
                src={user.avatarUrl}
                width={32}
                height={32}
                alt="User avatar"
              />
            </li>
            <li className={css.navAccountItem}>
              <button
                type="button"
                onClick={handleLogout}
                className={css.logOutLink}
              >
                Log Out
              </button>
            </li>
          </ul>
        ) : (
          !isLoading && (
            <ul className={css.navAccountList}>
              <li>
                <button
                  type="button"
                  onClick={openLogin}
                  className={css.loginLink}
                >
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
          )
        )}
      </nav>
    </header>
  );
}

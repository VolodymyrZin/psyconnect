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
export default function Header() {
  const user = useAuthStore(state => state.user);
  const isLoading = useAuthStore(state => state.isLoading);
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const clearUser = useAuthStore(state => state.clearUser);

  const openRegistration = useModalStore(state => state.openRegistration);
  const openLogin = useModalStore(state => state.openLogin);
  const clearFavorites = useFavoriteStore(state => state.clearFavorites);
  const router = useRouter();
  const pathname = usePathname();
  const isUserAuthenticated = !isLoading && isLoggedIn && user;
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
    <header className={css.header}>
      <div className="container">
        <div className={css.headerContainer}>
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
              {isUserAuthenticated && (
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
            {isUserAuthenticated ? (
              <ul className={css.navAccountListAuth}>
                <li className={css.navAccountItem}>
                  <p className={css.name}>
                    Welcome, <span>{user.name}</span>
                  </p>
                </li>
                <li className={css.navAccountImage}>
                  <Image
                    src={user.avatarUrl || '/default-avatar.avif'}
                    width={32}
                    height={32}
                    alt={user.avatarUrl ? 'User avatar' : 'Default avatar'}
                    className={css.avatarImage}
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
        </div>
      </div>
    </header>
  );
}

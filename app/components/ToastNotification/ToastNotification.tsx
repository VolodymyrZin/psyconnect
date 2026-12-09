'use client';
import { useModalStore } from '@/app/store/modalStore';
import css from './ToastNotification.module.css';
import { IconLock, IconX } from '@tabler/icons-react';
import { useEffect } from 'react';
export interface ToastNotificationProps {
  onClose: () => void;
}
export default function ToastNotification({ onClose }: ToastNotificationProps) {
  const openLogin = useModalStore(state => state.openLogin);
  useEffect(() => {
    const timeOut = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timeOut);
  }, [onClose]);
  return (
    <div className={css.toastNotification}>
      <div className={css.iconBgr}>
        <IconLock stroke={2} width={18} height={21} />
      </div>
      <div className={css.toastNotificationContent}>
        <h2 className={css.toastNotificationTitle}>Sign in required</h2>
        <p className={css.toastNotificationText}>
          Please log in or create an account to save specialists to your
          favorites.
        </p>
        <button
          type="button"
          onClick={() => {
            onClose();
            openLogin();
          }}
          className={css.loginBtn}
        >
          Log In
        </button>
      </div>
      <button
        type="button"
        className={css.closeBtn}
        onClick={onClose}
        aria-label="Close notification"
      >
        <IconX
          stroke={2}
          width={18}
          height={18}
          color="#404943"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

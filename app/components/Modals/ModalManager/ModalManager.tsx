'use client';

import { useModalStore } from '@/app/store/modalStore';
import LoginForm from '../LoginForm/LoginForm';
import RegistrationForm from '../RegistrationForm/RegistrationForm';
import ModalOverlay from '../ModalOverlay/ModalOverlay';
import BookingModal from '../BookingModal/BookingModal';
import { useEffect, useState, type ReactNode } from 'react';
export default function ModalManager() {
  const modalType = useModalStore(state => state.modalType);
  const modalData = useModalStore(state => state.modalData);
  const closeModal = useModalStore(state => state.closeModal);

  const [isBooked, setIsBooked] = useState(false);
  const handleBooked = () => setIsBooked(true);
  const handleModalClose = () => {
    setIsBooked(false);
    closeModal();
  };
  let modalContent: ReactNode = null;
  useEffect(() => {
    if (!modalType) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [modalType]);
  switch (modalType) {
    case 'login':
      modalContent = <LoginForm />;
      break;
    case 'registration':
      modalContent = <RegistrationForm />;
      break;
    case 'booking':
      if (modalData) {
        modalContent = (
          <BookingModal
            id={modalData._id}
            name={modalData.name}
            avatar_url={modalData.avatar_url}
            isBooked={isBooked}
            onBooked={handleBooked}
            onClose={handleModalClose}
          />
        );
      }
      break;
  }
  if (!modalContent) return null;

  return (
    <ModalOverlay onClose={handleModalClose} showCloseButton={!isBooked}>
      {modalContent}
    </ModalOverlay>
  );
}

import { IconCircleCheckFilled } from '@tabler/icons-react';
import css from './BookingSuccess.module.css';
export interface BookingSuccessProps {
  name: string;
  onClose: () => void;
}
export default function BookingSuccess({ name, onClose }: BookingSuccessProps) {
  return (
    <div className={css.successState}>
      <div className={css.successIconWrapperOuter}>
        <IconCircleCheckFilled color="#19724f" size={50} />
      </div>
      <h2 className={css.successTitle}>Your session has been booked!</h2>
      <div className={css.successText}>
        We&#39;ll send a confirmation to your email. {name} will contact you
        shortly.
      </div>
      <button type="button" onClick={onClose} className={css.closeBtn}>
        Close
      </button>
    </div>
  );
}

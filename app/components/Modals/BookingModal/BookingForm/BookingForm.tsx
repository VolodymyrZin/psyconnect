import css from './BookingForm.module.css';
import * as Yup from 'yup';

import { IconAlertCircle, IconChevronDown } from '@tabler/icons-react';
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from 'formik';
import { BookingValues } from '@/app/types/booking';
import toast from 'react-hot-toast';
import { createAppointment } from '@/app/lib/api/appointments';

import axios from 'axios';
import { useModalStore } from '@/app/store/modalStore';
export interface BookingFormProps {
  psychologistId: string;
  onBooked: () => void;
}
const initialValues = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
};

const bookingSchema = Yup.object().shape({
  name: Yup.string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be no more than 50 characters')
    .required('Please enter your full name'),
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  phone: Yup.string()
    .transform(value => value.replace(/[\s()-]/g, ''))
    .matches(/^(?:\+380|0)\d{9}$/, 'Enter a valid phone number')
    .required('Phone number is required'),
  date: Yup.string().required('Please select a date'),
  time: Yup.string().required('Please select a time'),
});
export default function BookingForm({
  psychologistId,
  onBooked,
}: BookingFormProps) {
  const closeModal = useModalStore(store => store.closeModal);
  const handleSubmit = async (
    values: BookingValues,
    actions: FormikHelpers<BookingValues>
  ) => {
    try {
      const dateTime = values.date + 'T' + values.time;
      const objDate = new Date(dateTime);
      const date = objDate.toISOString();
      const bookingData = {
        name: values.name,
        email: values.email,
        phone: values.phone.replace(/[\s()-]/g, ''),
        date,
        psychologistId,
      };
      await createAppointment(bookingData);
      onBooked();
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error) && error.response?.status === 400) {
        toast.error('Validation error');
      } else if (axios.isAxiosError(error) && error.response?.status === 404) {
        toast.error('Psychologist not found');
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } finally {
      actions.setSubmitting(false);
    }
  };
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={bookingSchema}
      onSubmit={handleSubmit}
    >
      {({ touched, errors, isSubmitting }) => (
        <Form className={css.bookingForm} noValidate={true}>
          <div className={css.bookingFormFields}>
            <label htmlFor="name" className={css.inputLabel}>
              Name
            </label>
            <div className={css.inputGroup}>
              <div className={css.inputWrapper}>
                <svg
                  className={css.inputIconMan}
                  color={touched.name && errors.name ? '#ba1a1a' : '#707973'}
                  width={16}
                  height={16}
                >
                  <use href="/sprite.svg#icon-man" aria-hidden="true" />
                </svg>
                <Field
                  className={`${css.inputField} ${touched.name && errors.name ? css.errorField : ''}`}
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your name"
                />
              </div>
              <ErrorMessage name="name">
                {msg => (
                  <div className={css.errorWrapper}>
                    <IconAlertCircle stroke={2} size={14} color=" #ba1a1a" />
                    <span className={css.error}>{msg}</span>
                  </div>
                )}
              </ErrorMessage>
            </div>
            <label htmlFor="email" className={css.inputLabel}>
              Email
            </label>
            <div className={css.inputGroup}>
              <div className={css.inputWrapper}>
                <svg
                  className={css.inputIconMan}
                  color={touched.email && errors.email ? '#ba1a1a' : '#707973'}
                  width={16}
                  height={16}
                >
                  <use href="/sprite.svg#icon-man" aria-hidden="true" />
                </svg>
                <Field
                  className={`${css.inputField} ${touched.email && errors.email ? css.errorField : ''}`}
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                />
              </div>
              <ErrorMessage name="email">
                {msg => (
                  <div className={css.errorWrapper}>
                    <IconAlertCircle stroke={2} size={14} color=" #ba1a1a" />
                    <span className={css.error}>{msg}</span>
                  </div>
                )}
              </ErrorMessage>
            </div>
            <label htmlFor="phone" className={css.inputLabel}>
              Phone Number
            </label>
            <div className={css.inputGroup}>
              <div className={css.inputWrapper}>
                <svg
                  className={css.inputIconMan}
                  color={touched.phone && errors.phone ? '#ba1a1a' : '#707973'}
                  width={16}
                  height={16}
                >
                  <use href="/sprite.svg#icon-man" aria-hidden="true" />
                </svg>
                <Field
                  className={`${css.inputField} ${touched.phone && errors.phone ? css.errorField : ''}`}
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder="Enter your phone number"
                />
              </div>
              <ErrorMessage name="phone">
                {msg => (
                  <div className={css.errorWrapper}>
                    <IconAlertCircle stroke={2} size={14} color=" #ba1a1a" />
                    <span className={css.error}>{msg}</span>
                  </div>
                )}
              </ErrorMessage>
            </div>
            <div className={css.dateTimeFieldsWrapper}>
              <div className={css.selectWrapper}>
                <label htmlFor="date" className={css.inputLabel}>
                  Date
                </label>
                <Field
                  className={css.dateField}
                  type="date"
                  id="date"
                  name="date"
                  min={new Date().toISOString().slice(0, 10)}
                  required
                  placeholder="Select date"
                />
                <ErrorMessage name="date">
                  {msg => (
                    <div className={css.errorWrapper}>
                      <IconAlertCircle stroke={2} size={14} color=" #ba1a1a" />
                      <span className={css.error}>{msg}</span>
                    </div>
                  )}
                </ErrorMessage>
              </div>
              <div className={css.selectWrapper}>
                <label htmlFor="time" className={css.inputLabel}>
                  Time
                </label>
                <IconChevronDown
                  stroke={2}
                  size={24}
                  className={css.arrowIcon}
                  aria-hidden="true"
                />
                <Field
                  as="select"
                  id="time"
                  name="time"
                  required
                  className={css.selectField}
                >
                  <option value="" className={css.timeField} disabled>
                    Select time
                  </option>
                  <option value="09:00" className={css.timeField}>
                    09:00 AM
                  </option>
                  <option value="09:30" className={css.timeField}>
                    09:30 AM
                  </option>
                  <option value="10:00" className={css.timeField}>
                    10:00 AM
                  </option>
                  <option value="10:30" className={css.timeField}>
                    10:30 AM
                  </option>
                  <option value="11:00" className={css.timeField}>
                    11:00 AM
                  </option>
                  <option value="11:30" className={css.timeField}>
                    11:30 AM
                  </option>
                  <option value="12:00" className={css.timeField}>
                    12:00 PM
                  </option>
                  <option value="12:30" className={css.timeField}>
                    12:30 PM
                  </option>
                  <option value="13:00" className={css.timeField}>
                    01:00 PM
                  </option>
                  <option value="13:30" className={css.timeField}>
                    01:30 PM
                  </option>
                  <option value="14:00" className={css.timeField}>
                    02:00 PM
                  </option>
                  <option value="14:30" className={css.timeField}>
                    02:30 PM
                  </option>
                  <option value="15:00" className={css.timeField}>
                    03:00 PM
                  </option>
                  <option value="15:30" className={css.timeField}>
                    03:30 PM
                  </option>
                  <option value="16:00" className={css.timeField}>
                    04:00 PM
                  </option>
                  <option value="16:30" className={css.timeField}>
                    04:30 PM
                  </option>
                  <option value="17:00" className={css.timeField}>
                    05:00 PM
                  </option>
                </Field>
                <ErrorMessage name="time">
                  {msg => (
                    <div className={css.errorWrapper}>
                      <IconAlertCircle stroke={2} size={14} color=" #ba1a1a" />
                      <span className={css.error}>{msg}</span>
                    </div>
                  )}
                </ErrorMessage>
              </div>
            </div>
          </div>
          <div className={css.wrapperBtn}>
            <button
              type="button"
              onClick={closeModal}
              className={css.cancelBtn}
            >
              Cancel
              <IconChevronDown stroke={2} size={12} aria-hidden="true" />
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={css.submitBtn}
            >
              Confirm Booking
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}

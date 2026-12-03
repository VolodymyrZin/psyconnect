import css from './RegistrationForm.module.css';
import * as Yup from 'yup';
import {
  IconMail,
  IconLock,
  IconEye,
  IconAlertCircle,
} from '@tabler/icons-react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import type { FormikHelpers } from 'formik';
import type { RegistrationValues } from '@/app/types/auth';
import { registration } from '@/app/lib/api/auth';
import { useAuthStore } from '@/app/store/authStore';
import getCurrentUser from '@/app/lib/api/currentUser';
import { useModalStore } from '@/app/store/modalStore';
import toast from 'react-hot-toast';
import axios from 'axios';

const initialValues: RegistrationValues = {
  name: '',
  email: '',
  password: '',
};
const registrationSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be no more than 50 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .max(64, 'Password must be no more than 64 characters')
    .required('Password is required'),
});
export default function RegistrationForm() {
  const setUser = useAuthStore(state => state.setUser);
  const closeModal = useModalStore(state => state.closeModal);
  const openLogin = useModalStore(state => state.openLogin);
  const handleSubmit = async (
    values: RegistrationValues,
    actions: FormikHelpers<RegistrationValues>
  ) => {
    try {
      await registration(values);
      setUser(await getCurrentUser());
      closeModal();
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        toast.error('An account with this email already exists.');
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } finally {
      actions.setSubmitting(false);
    }
  };
  return (
    <div className={css.registrationFormContent}>
      <h1 className={css.registrationFormTitle}>Create an Account</h1>
      <p className={css.registrationFormText}>
        Join PsyConnect to save your favorite specialists and book sessions.
      </p>
      <Formik
        initialValues={initialValues}
        validationSchema={registrationSchema}
        onSubmit={handleSubmit}
      >
        {({ touched, errors }) => (
          <Form className={css.registrationForm}>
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
                <IconMail
                  stroke={2}
                  size={22}
                  color={touched.name && errors.name ? '#ba1a1a' : '#707973'}
                  aria-hidden="true"
                  className={css.inputIconComp}
                />
                <Field
                  className={css.inputField}
                  type="email"
                  id="email"
                  name="email"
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
            <label htmlFor="password" className={css.inputLabel}>
              Create a password
            </label>
            <div className={css.inputGroup}>
              <div className={css.inputWrapper}>
                <IconLock
                  stroke={2}
                  size={20}
                  color={touched.name && errors.name ? '#ba1a1a' : '#707973'}
                  aria-hidden="true"
                  className={css.inputIconComp}
                />
                <Field
                  className={css.inputField}
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                />
                <IconEye
                  stroke={2}
                  size={20}
                  color="#707973"
                  className={css.inputIconEye}
                />
              </div>
              <ErrorMessage name="password">
                {msg => (
                  <div className={css.errorWrapper}>
                    <IconAlertCircle stroke={2} size={14} color=" #ba1a1a" />
                    <span className={css.error}>{msg}</span>
                  </div>
                )}
              </ErrorMessage>
            </div>
            <button type="submit" className={css.submitBtn}>
              Sign Up
            </button>
          </Form>
        )}
      </Formik>
      <p className={css.authSwitchText}>
        Already have an account?
        <button className={css.authSwitchBtn} type="button" onClick={openLogin}>
          Log In
        </button>
      </p>
    </div>
  );
}

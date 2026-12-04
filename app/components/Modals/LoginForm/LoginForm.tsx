import css from './LoginForm.module.css';
import * as Yup from 'yup';
import {
  IconMail,
  IconLock,
  IconEye,
  IconEyeClosed,
  IconAlertCircle,
} from '@tabler/icons-react';
import { useModalStore } from '@/app/store/modalStore';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useState } from 'react';
import type { LoginValues } from '@/app/types/auth';
import { login } from '@/app/lib/api/auth';
import { useAuthStore } from '@/app/store/authStore';
import getCurrentUser from '@/app/lib/api/currentUser';
import axios from 'axios';
import toast from 'react-hot-toast';

const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .max(64, 'Password must be no more than 64 characters')
    .required('Password is required'),
});
const initialValues = {
  email: '',
  password: '',
};

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const openRegistration = useModalStore(state => state.openRegistration);
  const setUser = useAuthStore(state => state.setUser);
  const closeModal = useModalStore(state => state.closeModal);
  const handleSubmit = async (values: LoginValues) => {
    try {
      await login(values);
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        toast.error('Invalid credentials');
      } else if (axios.isAxiosError(error) && error.response?.status === 400) {
        toast.error('Validation error');
      }
      return;
    }
    try {
      setUser(await getCurrentUser());
      closeModal();
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        toast.error('Unauthorized');
      }
    }
  };
  return (
    <div className={css.loginFormContent}>
      <h1 className={css.loginFormTitle}>Welcome Back</h1>
      <p className={css.loginFormText}>
        Log in to access your favorites and bookings.
      </p>
      <Formik
        initialValues={initialValues}
        validationSchema={loginSchema}
        onSubmit={handleSubmit}
      >
        {({ touched, errors, isSubmitting }) => (
          <Form className={css.loginForm}>
            <label
              htmlFor="email"
              className={`${css.inputLabel} ${touched.email && errors.email ? css.errorInputLabel : ''}`}
            >
              Email
            </label>
            <div className={css.inputGroup}>
              <div className={css.inputWrapper}>
                <IconMail
                  stroke={2}
                  size={22}
                  color={touched.email && errors.email ? ' #ba1a1a' : '#707973'}
                  aria-hidden="true"
                  className={css.inputIconComp}
                />
                <Field
                  className={css.inputField}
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
            <label
              htmlFor="password"
              className={`${css.inputLabel} ${touched.password && errors.password ? css.errorInputLabel : ''}`}
            >
              Create a password
            </label>
            <div className={css.inputGroup}>
              <div className={css.inputWrapper}>
                <IconLock
                  stroke={2}
                  size={20}
                  color={
                    touched.password && errors.password ? ' #ba1a1a' : '#707973'
                  }
                  aria-hidden="true"
                  className={css.inputIconComp}
                />
                <Field
                  className={css.inputField}
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  required
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className={css.inputIconEye}
                >
                  {showPassword ? (
                    <IconEyeClosed
                      stroke={2}
                      size={20}
                      color={
                        touched.password && errors.password
                          ? '#ba1a1a'
                          : '#707973'
                      }
                    />
                  ) : (
                    <IconEye
                      stroke={2}
                      size={20}
                      color={
                        touched.password && errors.password
                          ? '#ba1a1a'
                          : '#707973'
                      }
                    />
                  )}
                </button>
              </div>
              <ErrorMessage name="password">
                {msg => (
                  <div className={css.errorWrapper}>
                    <IconAlertCircle stroke={2} size={14} color="#ba1a1a" />
                    <span className={css.error}>{msg}</span>
                  </div>
                )}
              </ErrorMessage>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={css.submitBtn}
            >
              Log In
            </button>
          </Form>
        )}
      </Formik>
      <p className={css.authSwitchText}>
        Don&#39;t have an account?
        <button
          className={css.authSwitchBtn}
          type="button"
          onClick={openRegistration}
        >
          Sign Up
        </button>
      </p>
    </div>
  );
}

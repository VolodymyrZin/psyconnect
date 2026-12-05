import type {
  LoginValues,
  AuthResponse,
  RegistrationValues,
  CheckSessionResponse,
} from '@/app/types/auth';
import { api } from './api';

export async function registration(values: RegistrationValues) {
  const { data } = await api.post<AuthResponse>('/auth/register', values);
  return data;
}
export async function login(values: LoginValues) {
  const { data } = await api.post<AuthResponse>('/auth/login', values);
  return data;
}
export async function logout() {
  await api.post('/auth/logout');
}
export async function checkSession() {
  const { data } = await api.get<CheckSessionResponse>('/auth/session');
  return data;
}

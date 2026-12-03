import type {
  RegistrationResponse,
  RegistrationValues,
} from '@/app/types/auth';
import { api } from './api';

export async function registration(values: RegistrationValues) {
  const {data} = await api.post<RegistrationResponse>(
    '/auth/register',
    values
  );
  return data;
}

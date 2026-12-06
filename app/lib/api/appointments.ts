import type {
  CreateAppointmentRequest,
  CreateAppointmentResponse,
} from '@/app/types/booking';
import { api } from './api';

export async function createAppointment(values: CreateAppointmentRequest) {
  const { data } = await api.post<CreateAppointmentResponse>(
    '/appointments',
    values
  );
  return data;
}

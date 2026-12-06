export interface BookingValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
}

export interface Appointment {
  name: string;
  email: string;
  phone: string;
  date: string;
  psychologist: AppointmentPsychologist;
}
export interface AppointmentPsychologist {
  id: string;
  name: string;
}
export interface CreateAppointmentResponse {
  message: string;
  appointment: Appointment;
}
export interface CreateAppointmentRequest {
  name: string;
  email: string;
  phone: string;
  date: string;
  psychologistId: string;
}

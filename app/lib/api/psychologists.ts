import type {
  GetPsychologistsParams,
  GetPsychologistsResponse,
} from '@/app/types/psychologist';
import { api } from './api';

export default async function getPsychologists({
  page = 1,
  limit = 4,
  specialization,
  approach,
  price_max,
}: GetPsychologistsParams) {
  try {
    const response = await api.get<GetPsychologistsResponse>('/psychologists', {
      params: {
        page,
        limit,
        specialization,
        approach,
        price_max,
      },
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

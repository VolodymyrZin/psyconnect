import axios from 'axios';
import toast from 'react-hot-toast';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status >= 500) {
      console.error('Server error:', error);
      toast.error('Something went wrong. Please try again.');
    } else if (!error.response) {
      console.error('Network error:', error);
      toast.error(
        'Unable to connect to the server. Check your internet connection.'
      );
    }
    throw error;
  }
);

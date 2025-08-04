import { offerAPI } from '../api/axiosConfig';

export const fetchOffers = async () => {
 try {
   const response = await offerAPI.get('/');
   return response.data;
 } catch (error) {
   console.error('Error fetching offers:', error);
   return [];
 }
};
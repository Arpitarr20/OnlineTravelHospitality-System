import { promoAPI } from '../api/axiosConfig';

export const fetchPromotions = async () => {
 try {
   const response = await promoAPI.get('/');
   return response.data;
 } catch (error) {
   console.error('Error fetching promotions:', error);
   return [];
 }
};
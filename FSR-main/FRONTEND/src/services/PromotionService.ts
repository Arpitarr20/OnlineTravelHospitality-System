import { promoAPI } from '../api/axiosConfig';

export const getAllPromotions = () => promoAPI.get('/');

export const getActivePromotions = () => promoAPI.get('/active');

export const getPromotionsByType = (type: string) =>
  promoAPI.get(`/type/${type}`);


export const createPromotion = (data: FormData) =>
  promoAPI.post('/with-image', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const updatePromotion = (id: number, data: FormData) =>
  promoAPI.put(`/with-image/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },

  });

export const deletePromotion = (id: number) =>
  promoAPI.delete(`/${id}`);
 
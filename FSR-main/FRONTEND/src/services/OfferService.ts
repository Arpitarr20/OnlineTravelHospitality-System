import { offerAPI } from '../api/axiosConfig';


export const getAllOffers = () => offerAPI.get('/');
export const getActiveOffers = () => offerAPI.get('/active');
export const getOffersByType = (type: string) => offerAPI.get(`/type/${type}`);
export const createOffer = (data: FormData) =>
 offerAPI.post('', data, {
   headers: { 'Content-Type': 'multipart/form-data' }
 });
export const updateOffer = (id: number, data: FormData) =>
 offerAPI.put(`/${id}`, data, {
   headers: { 'Content-Type': 'multipart/form-data' }
 });
export const deleteOffer = (id: number) =>
 offerAPI.delete(`/${id}`);
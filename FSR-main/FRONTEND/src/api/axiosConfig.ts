import axios from 'axios';

const offerAPI = axios.create({
  baseURL: 'http://localhost:8084/api/offers',

});

const promoAPI = axios.create({
  baseURL: 'http://localhost:8085/api/promotions', // PROMOTION-SERVICE

});

export { offerAPI, promoAPI };

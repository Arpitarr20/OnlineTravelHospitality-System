import React, { useEffect } from 'react';
import PromotionForm from '../component/PromotionForm';
import PromoList from '../component/PromoList';
import { getAllPromotions } from '../services/PromotionService';

const PromotionManager: React.FC = () => {

  const fetchPromotions = async () => {
    try {
      const res = await getAllPromotions();
      if (Array.isArray(res.data)) {
      }
    } catch (err) {
      console.error('Error fetching promotions:', err);
    }
  };
  useEffect(() => {
    fetchPromotions();
  }, []);
  return (
<div className="dashboard-content p-4">
<h2 className="mb-3 text-primary fw">🎁 Promotion Overview</h2>
<PromotionForm refreshPromotions={fetchPromotions} />
<PromoList />
</div>

  );

};

export default PromotionManager;
 
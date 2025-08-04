import React, { useState } from 'react';

import OfferManager from './OfferManager';

import PromotionManager from './PromotionManager';

import '../styles/AdminOfferPromoPage.css';

const AdminOfferPromoPage: React.FC = () => {

  const [showOffer, setShowOffer] = useState(true);

  return (
<div className="container mt-4">
<div className="d-flex align-items-center justify-content-between mb-2">
<h2 className="text-primary fw-bold mb-0">

</h2>
<div className="form-check form-switch ms-3">
<input

            className="form-check-input"

            type="checkbox"

            id="toggleView"

            checked={!showOffer}

            onChange={() => setShowOffer(!showOffer)}

          />
<label className="form-check-label ms-2" htmlFor="toggleView">

            {showOffer ? 'Switch to Promotions' : 'Switch to Offers'}
</label>
</div>
</div>

      {showOffer ? <OfferManager /> : <PromotionManager />}
</div>

  );

};

export default AdminOfferPromoPage;
 
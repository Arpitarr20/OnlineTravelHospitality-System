import React from 'react';
import CarouselVideo from '../component/CarouselVideo';
import '../styles/OfferPromoPage.css';
import OfferPromo from './OfferPromo';

const OfferPromoPage: React.FC = () => {
 return (
<div className="offer-promo-wrapper">
<CarouselVideo />
<div className="banner p-4 mt-5 text-white">
    <h4>Today’s Deals</h4>
    <p className="page-subtitle">
        Spontaneous savings. Available nowhere else. Bookmark this page and check back daily.
    </p>
</div>
<br/>
<OfferPromo />
</div>
 );
};
export default OfferPromoPage;
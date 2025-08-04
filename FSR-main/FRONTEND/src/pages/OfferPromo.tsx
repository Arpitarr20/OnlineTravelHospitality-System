import React, { useEffect, useState } from 'react';

import CouponList from '../component/CouponList';
import CouponFilter from '../component/CouponFilter';
import { fetchOffers } from '../data/OfferData';
import { fetchPromotions } from '../data/PromoData';
import './OfferPromoPage';

interface Coupon {

  imgSrc: string;

  title: string;

  discount: string;

  code: string;

  expiresIn: string;

  category: 'Flight' | 'Hotel' | 'Package';

}

const OfferPromo: React.FC = () => {

  const [coupons, setCoupons] = useState<Coupon[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {

    const loadData = async () => {

      const offers = await fetchOffers();

      const promotions = await fetchPromotions();

      const formattedOffers = offers.map((offer: any) => ({

        imgSrc: offer.url,

        title: offer.title,

        discount: `$${offer.discountAmount}`,

        code: offer.couponCode,

        expiresIn: offer.endDate,

        category: offer.applicableTo,

      }));

      const formattedPromos = promotions.map((promo: any) => ({

        imgSrc: promo.url,

        title: promo.title,

        discount: `${promo.discountAmount}% OFF`,

        code: promo.couponCode,

        expiresIn: promo.validTo,

        category: promo.applicableFor,

      }));

      setCoupons([...formattedOffers, ...formattedPromos]);

    };

    loadData();

  }, []);

  const filteredCoupons = selectedCategory === 'All'

    ? coupons

    : coupons.filter(coupon => coupon.category === selectedCategory);

  return (
<div className="offer-promo-content">
<div className="filter-section">
<CouponFilter selectedCategory={selectedCategory} onChange={setSelectedCategory} />
</div>
<div className="coupon-section">
<CouponList coupons={filteredCoupons} />
</div>
</div>

  );

};

export default OfferPromo;
 
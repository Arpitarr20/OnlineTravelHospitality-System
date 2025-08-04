import React, { useState } from 'react';

import { Container } from 'react-bootstrap';

import CouponCard from './CouponCard';

import '../styles/CouponList.css';

interface Coupon {

  imgSrc: string;

  title: string;

  discount: string;

  code: string;

  expiresIn: string;

  category: 'Flight' | 'Hotel' | 'Package';

}

interface CouponListProps {

  coupons: Coupon[];

}

const CouponList: React.FC<CouponListProps> = ({ coupons }) => {

  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [selectedCategory] = useState<string>('All');

  const handleCopy = async (code: string) => {

    try {

      await navigator.clipboard.writeText(code);

      setCopiedCode(code);

      setTimeout(() => setCopiedCode(null), 1500);

    } catch {

      alert('Copy failed. Please copy manually.');

    }

  };

  const filteredCoupons = coupons.filter(

    (coupon) => selectedCategory === 'All' || coupon.category === selectedCategory

  );

  return (
<Container className="mt-4">
<div className="coupon-grid">

        {filteredCoupons.map((coupon, idx) => (
<div key={idx} className="coupon-col">
<CouponCard

              {...coupon}

              copiedCode={copiedCode}

              onCopy={handleCopy}

            />
</div>

        ))}
</div>
</Container>

  );

};

export default CouponList;
 
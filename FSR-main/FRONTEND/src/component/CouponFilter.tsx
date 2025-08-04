import React from 'react';
import '../styles/CouponFilter.css';

interface CouponFilterProps {
  selectedCategory: string;
  onChange: (category: string) => void;
}

const CouponFilter: React.FC<CouponFilterProps> = ({ selectedCategory, onChange }) => {
  const categories = ['All', 'Flight', 'Hotel', 'Package'];
  return (

<div className="filter-button-group">
      {categories.map((category) => (
<button
          key={category}
          className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
          onClick={() => onChange(category)}
>
          {category}
</button>
      ))}
</div>

  );

};

export default CouponFilter;
 
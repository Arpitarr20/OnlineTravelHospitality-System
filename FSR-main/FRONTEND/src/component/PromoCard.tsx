// src/components/Promotion/PromoCard.tsx

import React from 'react';

import { Card, Button } from 'react-bootstrap';

import '../styles/PromoCard.css';

export type Promotion = {

  promotionId: number;

  title: string;

  description: string;

  discountAmount: number;

  validFrom: string;

  validTo: string;

  applicableFor: string;

  couponCode: string;

  url: string;

};

interface PromoCardProps {

  promo: Promotion;

  onEdit: (promo: Promotion) => void;

  onDelete: (id: number) => void;

}

const PromoCard: React.FC<PromoCardProps> = ({ promo, onEdit, onDelete }) => {

  return (
<Card className="promo-card shadow-sm">

      {promo.url && <Card.Img variant="top" src={promo.url} className="promo-card-img" />}
<Card.Body>
<Card.Title>{promo.title}</Card.Title>
<Card.Text><strong>Description:</strong> {promo.description}</Card.Text>
<Card.Text><strong>Discount:</strong> ₹{promo.discountAmount}</Card.Text>
<Card.Text><strong>Valid From:</strong> {promo.validFrom}</Card.Text>
<Card.Text><strong>Valid To:</strong> {promo.validTo}</Card.Text>
<Card.Text><strong>Applicable For:</strong> {promo.applicableFor}</Card.Text>
<Card.Text>
<strong>Coupon Code:</strong>{' '}
<span className="badge bg-success">{promo.couponCode}</span>
</Card.Text>
<div className="d-flex justify-content-center gap-3 mt-3">
<Button variant="primary" size="sm" onClick={() => onEdit(promo)}>Update</Button>
<Button variant="danger" size="sm" onClick={() => onDelete(promo.promotionId)}>Delete</Button>
</div>
</Card.Body>
</Card>

  );

};

export default PromoCard;
 
import React from 'react';

import { Card, Button } from 'react-bootstrap';

import "../styles/OfferCard.css"

export type Offer = {

  offerId: number;

  title: string;

  description: string;

  discountAmount: number;

  startDate: string;

  endDate: string;

  applicableTo: string;

  couponCode: string;

  url: string;

};

interface OfferCardProps {

  offer: Offer;

  onEdit: (offer: Offer) => void;

  onDelete: (id: number) => void;

}

const OfferCard: React.FC<OfferCardProps> = ({ offer, onEdit, onDelete }) => {

  return (
<Card className="offer-card shadow-sm">

      {offer.url && (
<Card.Img variant="top" src={offer.url} className="offer-card-img" />

      )}
<Card.Body>
<Card.Title>{offer.title}</Card.Title>
<Card.Text><strong>Description:</strong> {offer.description}</Card.Text>
<Card.Text><strong>Discount:</strong> ₹{offer.discountAmount}</Card.Text>
<Card.Text><strong>Start Date:</strong> {offer.startDate}</Card.Text>
<Card.Text><strong>End Date:</strong> {offer.endDate}</Card.Text>
<Card.Text><strong>Applicable To:</strong> {offer.applicableTo}</Card.Text>
<Card.Text>
<strong>Coupon Code:</strong>{' '}
<span className="badge bg-success">{offer.couponCode}</span>
</Card.Text>
<div className="d-flex justify-content-center gap-3 mt-3">
<Button variant="primary" size="sm" onClick={() => onEdit(offer)}>

            Update
</Button>
<Button variant="danger" size="sm" onClick={() => onDelete(offer.offerId)}>

            Delete
</Button>
</div>
</Card.Body>
</Card>

  );

};

export default OfferCard;
 
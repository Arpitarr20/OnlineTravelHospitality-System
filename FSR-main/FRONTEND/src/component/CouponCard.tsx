import React, { useState } from 'react';

import { Card, Button, Collapse } from 'react-bootstrap';

import '../styles/CouponCard.css';

interface CouponCardProps {

  imgSrc: string;

  title: string;

  discount: string;

  code: string;

  expiresIn: string;

  copiedCode: string | null;

  onCopy: (code: string) => void;

}

const CouponCard: React.FC<CouponCardProps> = ({

  imgSrc,

  title,

  discount,

  code,

  expiresIn,

  copiedCode,

  onCopy,

}) => {

  const [open, setOpen] = useState(false);

  return (
<Card className="coupon-card">
<Card.Img variant="top" src={imgSrc} className="coupon-img" />
<Card.Body className="coupon-body">
<Card.Title className="coupon-title">{title}</Card.Title>
<div className="code-box">
<p className="coupon-code"><strong>Code:</strong> {code}</p>
<Button

            variant="primary"

            onClick={() => onCopy(code)}

            className="copy-btn"
>

            {copiedCode === code ? 'Copied!' : 'Copy Code'}
</Button>
<div className="arrow-toggle" onClick={() => setOpen(!open)}>
<span className={`arrow-icon ${open ? 'rotate' : ''}`}>⌄</span>
</div>
<Collapse in={open}>
<div className="coupon-details">
<p><strong>Discount:</strong> {discount}</p>
<p><strong>Expires on:</strong> {expiresIn}</p>
</div>
</Collapse>
</div>
</Card.Body>
</Card>

  );

};

export default CouponCard;
 
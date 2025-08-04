import React, { useState } from 'react';

import { createPromotion } from '../services/PromotionService';

import { Form, Row, Col, Button, Card } from 'react-bootstrap';

import '../styles/PromotionForm.css';

interface PromotionFormProps {

  refreshPromotions: () => void;

}

type Promotion = {

  title: string;

  description: string;

  discountAmount: number;

  validFrom: string;

  validTo: string;

  applicableFor: string;

  couponCode: string;

  promotionImage: File | null;

};

const initialPromotion: Promotion = {

  title: '',

  description: '',

  discountAmount: 0,

  validFrom: '',

  validTo: '',

  applicableFor: '',

  couponCode: '',

  promotionImage: null,

};

const PromotionForm: React.FC<PromotionFormProps> = ({ refreshPromotions }) => {

  const [promoForm, setPromoForm] = useState<Promotion>(initialPromotion);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const { name, value } = e.target;

    setPromoForm({ ...promoForm, [name]: value });

  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const file = e.target.files?.[0] || null;

    setPromoForm({ ...promoForm, promotionImage: file });

  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    const payload = {

      title: promoForm.title,

      description: promoForm.description,

      discountAmount: promoForm.discountAmount,

      validFrom: promoForm.validFrom,

      validTo: promoForm.validTo,

      applicableFor: promoForm.applicableFor,

      couponCode: promoForm.couponCode,

    };

    const formData = new FormData();

    formData.append('data', new Blob([JSON.stringify(payload)], { type: 'application/json' }));

    if (promoForm.promotionImage) {

      formData.append('image', promoForm.promotionImage);

    }

    await createPromotion(formData);

    setPromoForm(initialPromotion);

    refreshPromotions(); // 🔄 update promotion list

  };

  return (
<Card className="promotion-card glass p-4 mt-4">
<h4 className="mb-3">Create Promotion</h4>
<Form onSubmit={handleSubmit} encType="multipart/form-data">
<Row className="mb-3">
<Col md={6}>
<Form.Group controlId="Title">
<Form.Label>Title</Form.Label>
<Form.Control

                type="text"

                name="title"

                value={promoForm.title}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
<Col md={6}>
<Form.Group controlId="Description">
<Form.Label>Description</Form.Label>
<Form.Control

                type="text"

                name="description"

                value={promoForm.description}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
</Row>
<Row className="mb-3">
<Col md={4}>
<Form.Group controlId="DiscountAmount">
<Form.Label>Discount Amount (₹)</Form.Label>
<Form.Control

                type="number"

                name="discountAmount"

                value={promoForm.discountAmount}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
<Col md={4}>
<Form.Group controlId="ValidFrom">
<Form.Label>Valid From</Form.Label>
<Form.Control

                type="date"

                name="validFrom"

                value={promoForm.validFrom}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
<Col md={4}>
<Form.Group controlId="ValidTo">
<Form.Label>Valid To</Form.Label>
<Form.Control

                type="date"

                name="validTo"

                value={promoForm.validTo}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
</Row>
<Row className="mb-3">
<Col md={6}>
<Form.Group controlId="ApplicableFor">
<Form.Label>Applicable For</Form.Label>
<Form.Control

                type="text"

                name="applicableFor"

                value={promoForm.applicableFor}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
<Col md={6}>
<Form.Group controlId="CouponCode">
<Form.Label>Coupon Code</Form.Label>
<Form.Control

                type="text"

                name="couponCode"

                value={promoForm.couponCode}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
</Row>
<Row className="mb-3">
<Col md={12}>
<Form.Group controlId="Image">
<Form.Label>Upload Image</Form.Label>
<Form.Control

                type="file"

                name="promotionImage"

                accept="image/*"

                onChange={handleImageChange}

              />
</Form.Group>
</Col>
</Row>
<Button type="submit" variant="primary">Add Promotion</Button>
</Form>
</Card>

  );

};

export default PromotionForm;
 
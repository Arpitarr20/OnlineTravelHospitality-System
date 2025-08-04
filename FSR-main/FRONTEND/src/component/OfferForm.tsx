import React, { useState } from 'react';

import { createOffer } from '../services/OfferService';

import { Form, Row, Col, Button, Card } from 'react-bootstrap';

import "../styles/OfferForm.css"

type Offer = {

  title: string;

  description: string;

  discountAmount: number;

  startDate: string;

  endDate: string;

  applicableTo: string;

  couponCode: string;

  offerImage: File | null;

};

const initialOffer: Offer = {

  title: '',

  description: '',

  discountAmount: 0,

  startDate: '',

  endDate: '',

  applicableTo: '',

  couponCode: '',

  offerImage: null,

};

const OfferFormComponent: React.FC = () => {

  const [offerForm, setOfferForm] = useState<Offer>(initialOffer);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const { name, value } = e.target;

    setOfferForm({ ...offerForm, [name]: value });

  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const file = e.target.files?.[0] || null;

    setOfferForm({ ...offerForm, offerImage: file });

  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    const formData = new FormData();

    const offerPayload = {

      title: offerForm.title,

      description: offerForm.description,

      discountAmount: offerForm.discountAmount,

      startDate: offerForm.startDate,

      endDate: offerForm.endDate,

      applicableTo: offerForm.applicableTo,

      couponCode: offerForm.couponCode,

    };

    formData.append(

      'data',

      new Blob([JSON.stringify(offerPayload)], {

        type: 'application/json',

      })

    );

    if (offerForm.offerImage) {

      formData.append('image', offerForm.offerImage);

    }

    await createOffer(formData);

    setOfferForm(initialOffer);

    window.location.reload();

  };

  return (
<Card className="offer-card glass p-4 mt-4">
<h4 className="mb-3">Create Offer</h4>
<Form onSubmit={handleSubmit} encType="multipart/form-data">
<Row className="mb-3">
<Col md={6}>
<Form.Group controlId="Title">
<Form.Label>Title</Form.Label>
<Form.Control

                type="text"

                name="title"

                value={offerForm.title}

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

                value={offerForm.description}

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

                value={offerForm.discountAmount}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
<Col md={4}>
<Form.Group controlId="StartDate">
<Form.Label>Start Date</Form.Label>
<Form.Control

                type="date"

                name="startDate"

                value={offerForm.startDate}

                onChange={handleChange}

                required

              />
</Form.Group>
</Col>
<Col md={4}>
<Form.Group controlId="EndDate">
<Form.Label>End Date</Form.Label>
<Form.Control

                type="date"

                name="endDate"

                value={offerForm.endDate}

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

                name="applicableTo"

                value={offerForm.applicableTo}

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

                value={offerForm.couponCode}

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

                name="offerImage"

                accept="image/*"

                onChange={handleImageChange}

              />
</Form.Group>
</Col>
</Row>
<Button type="submit" variant="primary">

          Add Offer
</Button>
</Form>
</Card>

  );

};

export default OfferFormComponent;
 
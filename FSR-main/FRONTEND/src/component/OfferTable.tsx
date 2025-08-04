import React, { useEffect, useState } from 'react';

import { Card, Button, Row, Col, Modal, Form } from 'react-bootstrap';

import {

  getAllOffers,

  deleteOffer as deleteOfferService,

  updateOffer as updateOfferService,

} from '../services/OfferService';

import "../styles/OfferTable.css";

type Offer = {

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

const OfferTable: React.FC = () => {

  const [offers, setOffers] = useState<Offer[]>([]);

  const [showModal, setShowModal] = useState(false);

  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {

    fetchOffers();

  }, []);

  const fetchOffers = async () => {

    try {

      const res = await getAllOffers();

      if (Array.isArray(res.data)) {

        setOffers(res.data);

      }

    } catch (error) {

      console.error('Error fetching offers:', error);

    }

  };

  const deleteOffer = async (id: number) => {

    try {

      await deleteOfferService(id);

      setOffers((prev) => prev.filter((o) => o.offerId !== id));

    } catch (error) {

      console.error('Error deleting offer:', error);

    }

  };

  const handleEditClick = (offer: Offer) => {

    setSelectedOffer({ ...offer });

    setImageFile(null); // Reset image

    setShowModal(true);

  };

  const handleUpdate = async () => {

    if (!selectedOffer) return;

    const formData = new FormData();

    formData.append('data', new Blob([JSON.stringify({
      title: selectedOffer?.title,
      description: selectedOffer?.description,
      discountAmount: selectedOffer?.discountAmount,
      startDate: selectedOffer?.startDate,
      endDate: selectedOffer?.endDate,
      applicableTo: selectedOffer?.applicableTo,
      couponCode: selectedOffer?.couponCode,
     })], { type: 'application/json' }));

    if (imageFile) {

      formData.append('image', imageFile); // Only if new image selected

    }

    try {

      const response = await updateOfferService(selectedOffer.offerId, formData);

      console.log("Offer updated:", response.data);

      fetchOffers(); // reload

      setShowModal(false);

    } catch (error) {

      console.error("Update failed:", error);

    }

  };

  return (
<>
<Card className="glass offer-table-card mt-4">
<h5 className="text-primary">Offer List</h5>
<hr className="mx-3 mb-0" />
<div className="p-3">

          {offers.length === 0 ? (
<p className="text-muted text-center">No offers found</p>

          ) : (

            offers.map((o) => (
<Card key={o.offerId} className="mb-3 p-3 shadow-sm border-0 offer-card">
<Row>
<Col md={4} className="d-flex align-items-center justify-content-center">

                    {o.url ? (
<img src={o.url} alt="Offer" className="offer-image-preview" />

                    ) : (
<p className="text-muted">No image</p>

                    )}
</Col>
<Col md={8}>
<h5>{o.title}</h5>
<p><strong>Description:</strong> {o.description}</p>
<p><strong>Discount:</strong> ₹{o.discountAmount}</p>
<p><strong>Start Date:</strong> {o.startDate}</p>
<p><strong>End Date:</strong> {o.endDate}</p>
<p><strong>Applicable To:</strong> {o.applicableTo}</p>
<p><strong>Coupon Code:</strong> <span className="badge bg-success">{o.couponCode}</span></p>
<div className="d-flex gap-2">
<Button variant="primary" size="sm" onClick={() => handleEditClick(o)}>

                        Update
</Button>
<Button variant="danger" size="sm" onClick={() => o.offerId && deleteOffer(o.offerId)}>

                        Delete
</Button>
</div>
</Col>
</Row>
</Card>

            ))

          )}
</div>
</Card>

      {/* Modal for Updating Offer */}
<Modal show={showModal} onHide={() => setShowModal(false)}>
<Modal.Header closeButton>
<Modal.Title>Update Offer</Modal.Title>
</Modal.Header>
<Modal.Body>

          {selectedOffer && (
<Form>
<Form.Group>
<Form.Label>Title</Form.Label>
<Form.Control

                  type="text"

                  value={selectedOffer.title}

                  onChange={(e) => setSelectedOffer({ ...selectedOffer, title: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Description</Form.Label>
<Form.Control

                  type="text"

                  value={selectedOffer.description}

                  onChange={(e) => setSelectedOffer({ ...selectedOffer, description: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Discount Amount</Form.Label>
<Form.Control

                  type="number"

                  value={selectedOffer.discountAmount}

                  onChange={(e) => setSelectedOffer({ ...selectedOffer, discountAmount: parseFloat(e.target.value) })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Start Date</Form.Label>
<Form.Control

                  type="date"

                  value={selectedOffer.startDate}

                  onChange={(e) => setSelectedOffer({ ...selectedOffer, startDate: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>End Date</Form.Label>
<Form.Control

                  type="date"

                  value={selectedOffer.endDate}

                  onChange={(e) => setSelectedOffer({ ...selectedOffer, endDate: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Applicable To</Form.Label>
<Form.Control

                  type="text"

                  value={selectedOffer.applicableTo}

                  onChange={(e) => setSelectedOffer({ ...selectedOffer, applicableTo: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Coupon Code</Form.Label>
<Form.Control

                  type="text"

                  value={selectedOffer.couponCode}

                  onChange={(e) => setSelectedOffer({ ...selectedOffer, couponCode: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Update Image</Form.Label>
<Form.Control

                  type="file"

                  accept="image/*"

                  onChange={(e) => {

                    const fileInput = e.target as HTMLInputElement;

                    setImageFile(fileInput.files?.[0] || null);

                  }}

                />
</Form.Group>
</Form>

          )}
</Modal.Body>
<Modal.Footer>
<Button variant="secondary" onClick={() => setShowModal(false)}>

            Cancel
</Button>
<Button variant="success" onClick={handleUpdate}>

            Save Changes
</Button>
</Modal.Footer>
</Modal>
</>

  );

};

export default OfferTable;
 
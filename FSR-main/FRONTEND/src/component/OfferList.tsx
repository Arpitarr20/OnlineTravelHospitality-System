import React, { useEffect, useState } from 'react';

import { Card, Button, Modal, Form, Row, Col } from 'react-bootstrap';

import OfferCard, { type Offer } from './OfferCard';

import {

  getAllOffers,

  deleteOffer as deleteOfferService,

  updateOffer as updateOfferService

} from '../services/OfferService';

import "../styles/OfferList.css";

const OfferList: React.FC = () => {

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

    setImageFile(null);

    setShowModal(true);

  };

  const handleUpdate = async () => {

    if (!selectedOffer) return;

    const formData = new FormData();

    formData.append('data', new Blob([JSON.stringify({

      title: selectedOffer.title,

      description: selectedOffer.description,

      discountAmount: selectedOffer.discountAmount,

      startDate: selectedOffer.startDate,

      endDate: selectedOffer.endDate,

      applicableTo: selectedOffer.applicableTo,

      couponCode: selectedOffer.couponCode

    })], { type: 'application/json' }));

    if (imageFile) {

      formData.append('image', imageFile);

    }

    try {

      await updateOfferService(selectedOffer.offerId, formData);

      fetchOffers();

      setShowModal(false);

    } catch (error) {

      console.error("Update failed:", error);

    }

  };

  return (
<>
<Card className="glass offer-table-card mt-4 mx-0">
<h5 className="text-primary">Offer List</h5>
<hr className="mx-3 mb-0" />
<div className="p-3">

{offers.length === 0 ? (
<p className="text-muted text-center">No offers found</p>

) : (
<Row>

    {offers.map((offer) => (
<Col key={offer.offerId} md={4} className="mb-4">
<OfferCard

          offer={offer}

          onEdit={handleEditClick}

          onDelete={deleteOffer}

        />
</Col>

    ))}
</Row>

)}
 
</div>
</Card>

      {/* Modal */}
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

                  onChange={(e) =>

                    setSelectedOffer({

                      ...selectedOffer,

                      discountAmount: parseFloat(e.target.value)

                    })

                  }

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

                  onChange={(e) =>

                    setSelectedOffer({ ...selectedOffer, applicableTo: e.target.value })

                  }

                />
</Form.Group>
<Form.Group>
<Form.Label>Coupon Code</Form.Label>
<Form.Control

                  type="text"

                  value={selectedOffer.couponCode}

                  onChange={(e) =>

                    setSelectedOffer({ ...selectedOffer, couponCode: e.target.value })

                  }

                />
</Form.Group>
<Form.Group>
<Form.Label>Update Image</Form.Label>
<Form.Control

                  type="file"

                  accept="image/*"

                  onChange={(e) => {

                    const target = e.target as HTMLInputElement;

                    setImageFile(target.files?.[0] || null);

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

export default OfferList;
 
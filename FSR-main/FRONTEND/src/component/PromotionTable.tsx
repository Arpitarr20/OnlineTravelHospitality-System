import React, { useState } from 'react';

import { Card, Button, Row, Col, Modal, Form } from 'react-bootstrap';

import { deletePromotion as deletePromotionService, updatePromotion as updatePromotionService } from '../services/PromotionService';

import '../styles/PromotionTable.css';

interface Promotion {

  promotionId: number;

  title: string;

  description: string;

  discountAmount: number;

  validFrom: string;

  validTo: string;

  applicableFor: string;

  couponCode: string;

  url: string;

}

interface PromotionTableProps {

  promotions: Promotion[];

  refreshPromotions: () => void;

}

const PromotionTable: React.FC<PromotionTableProps> = ({ promotions, refreshPromotions }) => {

  const [showModal, setShowModal] = useState(false);

  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);

  const deletePromotion = async (id: number) => {

    try {

      await deletePromotionService(id);

      refreshPromotions(); // update list after delete

    } catch (error) {

      console.error('Error deleting promotion:', error);

    }

  };

  const handleEditClick = (promotion: Promotion) => {

    setSelectedPromotion({ ...promotion });

    setImageFile(null);

    setShowModal(true);

  };

  const handleUpdate = async () => {

    if (!selectedPromotion) return;

    const formData = new FormData();

    formData.append('data', new Blob([JSON.stringify({

      title: selectedPromotion.title,

      description: selectedPromotion.description,

      discountAmount: selectedPromotion.discountAmount,

      validFrom: selectedPromotion.validFrom,

      validTo: selectedPromotion.validTo,

      applicableFor: selectedPromotion.applicableFor,

      couponCode: selectedPromotion.couponCode,

    })], { type: 'application/json' }));

    if (imageFile) {

      formData.append('image', imageFile);

    }

    try {

      await updatePromotionService(selectedPromotion.promotionId, formData);

      refreshPromotions();

      setShowModal(false);

    } catch (error) {

      console.error("Update failed:", error);

    }

  };

  return (
<>
<Card className="glass promotion-table-card mt-4">
<h5 className="text-primary">Promotion List</h5>
<hr className="mx-3 mb-0" />
<div className="p-3">

          {promotions.length === 0 ? (
<p className="text-muted text-center">No promotions found</p>

          ) : (

            promotions.map((p) => (
<Card key={p.promotionId} className="mb-3 p-3 shadow-sm border-0 offer-card">
<Row>
<Col md={4} className="d-flex align-items-center justify-content-center">

                    {p.url ? (
<img src={p.url} alt="Promotion" className="offer-image-preview" />

                    ) : (
<p className="text-muted">No image</p>

                    )}
</Col>
<Col md={8}>
<h5>{p.title}</h5>
<p><strong>Description:</strong> {p.description}</p>
<p><strong>Discount:</strong> ₹{p.discountAmount}</p>
<p><strong>Valid From:</strong> {p.validFrom}</p>
<p><strong>Valid To:</strong> {p.validTo}</p>
<p><strong>Applicable For:</strong> {p.applicableFor}</p>
<p><strong>Coupon Code:</strong> <span className="badge bg-success">{p.couponCode}</span></p>
<div className="d-flex gap-2">
<Button variant="primary" size="sm" onClick={() => handleEditClick(p)}>Update</Button>
<Button variant="danger" size="sm" onClick={() => deletePromotion(p.promotionId)}>Delete</Button>
</div>
</Col>
</Row>
</Card>

            ))

          )}
</div>
</Card>
<Modal show={showModal} onHide={() => setShowModal(false)}>
<Modal.Header closeButton>
<Modal.Title>Update Promotion</Modal.Title>
</Modal.Header>
<Modal.Body>

          {selectedPromotion && (
<Form>
<Form.Group>
<Form.Label>Title</Form.Label>
<Form.Control

                  type="text"

                  value={selectedPromotion.title}

                  onChange={(e) => setSelectedPromotion({ ...selectedPromotion, title: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Description</Form.Label>
<Form.Control

                  type="text"

                  value={selectedPromotion.description}

                  onChange={(e) => setSelectedPromotion({ ...selectedPromotion, description: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Discount Amount</Form.Label>
<Form.Control

                  type="number"

                  value={selectedPromotion.discountAmount}

                  onChange={(e) => setSelectedPromotion({ ...selectedPromotion, discountAmount: parseFloat(e.target.value) })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Valid From</Form.Label>
<Form.Control

                  type="date"

                  value={selectedPromotion.validFrom}

                  onChange={(e) => setSelectedPromotion({ ...selectedPromotion, validFrom: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Valid To</Form.Label>
<Form.Control

                  type="date"

                  value={selectedPromotion.validTo}

                  onChange={(e) => setSelectedPromotion({ ...selectedPromotion, validTo: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Applicable For</Form.Label>
<Form.Control

                  type="text"

                  value={selectedPromotion.applicableFor}

                  onChange={(e) => setSelectedPromotion({ ...selectedPromotion, applicableFor: e.target.value })}

                />
</Form.Group>
<Form.Group>
<Form.Label>Coupon Code</Form.Label>
<Form.Control

                  type="text"

                  value={selectedPromotion.couponCode}

                  onChange={(e) => setSelectedPromotion({ ...selectedPromotion, couponCode: e.target.value })}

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
<Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
<Button variant="success" onClick={handleUpdate}>Save Changes</Button>
</Modal.Footer>
</Modal>
</>

  );

};

export default PromotionTable;
 
// src/components/Promotion/PromoList.tsx

import React, { useEffect, useState } from 'react';

import { Card, Button, Modal, Form, Row, Col } from 'react-bootstrap';

import PromoCard, { type Promotion } from './PromoCard';

import {

  getAllPromotions,

  deletePromotion as deletePromotionService,

  updatePromotion as updatePromotionService

} from '../services/PromotionService';

import '../styles/PromoList.css';

const PromoList: React.FC = () => {

  const [promos, setPromos] = useState<Promotion[]>([]);

  const [showModal, setShowModal] = useState(false);

  const [selectedPromo, setSelectedPromo] = useState<Promotion | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {

    fetchPromotions();

  }, []);

  const fetchPromotions = async () => {

    try {

      const res = await getAllPromotions();

      if (Array.isArray(res.data)) {

        setPromos(res.data);

      }

    } catch (error) {

      console.error('Error fetching promotions:', error);

    }

  };

  const deletePromotion = async (id: number) => {

    try {

      await deletePromotionService(id);

      setPromos((prev) => prev.filter((p) => p.promotionId !== id));

    } catch (error) {

      console.error('Error deleting promotion:', error);

    }

  };

  const handleEditClick = (promo: Promotion) => {

    setSelectedPromo({ ...promo });

    setImageFile(null);

    setShowModal(true);

  };

  const handleUpdate = async () => {

    if (!selectedPromo) return;

    const formData = new FormData();

    formData.append('data', new Blob([JSON.stringify({

      title: selectedPromo.title,

      description: selectedPromo.description,

      discountAmount: selectedPromo.discountAmount,

      validFrom: selectedPromo.validFrom,

      validTo: selectedPromo.validTo,

      applicableFor: selectedPromo.applicableFor,

      couponCode: selectedPromo.couponCode

    })], { type: 'application/json' }));

    if (imageFile) formData.append('image', imageFile);

    try {

      await updatePromotionService(selectedPromo.promotionId, formData);

      fetchPromotions();

      setShowModal(false);

    } catch (error) {

      console.error("Update failed:", error);

    }

  };

  return (
<>
<Card className="glass promo-list-card mt-3 mx-0">
<h5 className="text-primary mb-2">Promotion List</h5>
<hr className="mx-3 mb-0" />
<div className="p-3">

          {promos.length === 0 ? (
<p className="text-muted text-center">No promotions found</p>

          ) : (
<Row>

              {promos.map((promo) => (
<Col key={promo.promotionId} md={4} className="mb-4">
<PromoCard

                    promo={promo}

                    onEdit={handleEditClick}

                    onDelete={deletePromotion}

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
<Modal.Title>Update Promotion</Modal.Title>
</Modal.Header>
<Modal.Body>

          {selectedPromo && (
<Form>
<Form.Group><Form.Label>Title</Form.Label>
<Form.Control

                  type="text"

                  value={selectedPromo.title}

                  onChange={(e) => setSelectedPromo({ ...selectedPromo, title: e.target.value })}

                />
</Form.Group>
<Form.Group><Form.Label>Description</Form.Label>
<Form.Control

                  type="text"

                  value={selectedPromo.description}

                  onChange={(e) => setSelectedPromo({ ...selectedPromo, description: e.target.value })}

                />
</Form.Group>
<Form.Group><Form.Label>Discount Amount</Form.Label>
<Form.Control

                  type="number"

                  value={selectedPromo.discountAmount}

                  onChange={(e) => setSelectedPromo({ ...selectedPromo, discountAmount: parseFloat(e.target.value) })}

                />
</Form.Group>
<Form.Group><Form.Label>Valid From</Form.Label>
<Form.Control

                  type="date"

                  value={selectedPromo.validFrom}

                  onChange={(e) => setSelectedPromo({ ...selectedPromo, validFrom: e.target.value })}

                />
</Form.Group>
<Form.Group><Form.Label>Valid To</Form.Label>
<Form.Control

                  type="date"

                  value={selectedPromo.validTo}

                  onChange={(e) => setSelectedPromo({ ...selectedPromo, validTo: e.target.value })}

                />
</Form.Group>
<Form.Group><Form.Label>Applicable For</Form.Label>
<Form.Control

                  type="text"

                  value={selectedPromo.applicableFor}

                  onChange={(e) => setSelectedPromo({ ...selectedPromo, applicableFor: e.target.value })}

                />
</Form.Group>
<Form.Group><Form.Label>Coupon Code</Form.Label>
<Form.Control

                  type="text"

                  value={selectedPromo.couponCode}

                  onChange={(e) => setSelectedPromo({ ...selectedPromo, couponCode: e.target.value })}

                />
</Form.Group>
<Form.Group><Form.Label>Update Image</Form.Label>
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
<Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
<Button variant="success" onClick={handleUpdate}>Save Changes</Button>
</Modal.Footer>
</Modal>
</>

  );

};

export default PromoList;
 
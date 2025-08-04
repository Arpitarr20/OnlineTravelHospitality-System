import React from 'react';
// import OfferTable from '../components/Offer/OfferTable';
import OfferForm from '../component/OfferForm';
import OfferList from '../component/OfferList';

const OfferManager: React.FC = () => {
 return (
<div className="dashboard-content p-4">
<h2 className="mb-3 text-primary fw">🎁 Offer Overview</h2>
<OfferForm />
<OfferList />
{/* <OfferTable /> */}

</div>
 );
};
export default OfferManager;
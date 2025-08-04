import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { useForm, type SubmitHandler, type Resolver } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useLocation, useNavigate } from 'react-router-dom';
import * as yup from 'yup';
import axiosInstance from '../api/axiosInstance';
import PaymentForm from './PaymentForm';
import PaymentSummary from './PaymentSummary';
import '../styles/Payment.css';
const oceanBlue = '#0077be';
type CouponState = {
 code: string;
 discount: number;
 isValid: boolean;
 message: string;
};
const availableCoupons = [
 { code: '', description: 'Select a coupon', discount: 0 },
 { code: 'FLYSUMMER2025', description: 'Summer Escape Flight Offer', discount: 2000 },
 { code: 'MONSOONSTAY25', description: 'Monsoon Hotel Saver', discount: 1400 },
 { code: 'ROAMWKND', description: 'Weekend Getaway Bonanza', discount: 3000 },
 { code: 'LASTMIN', description: 'Last Minute Getaway Package', discount: 3500 },
 { code: 'MIDWEEK1200', description: 'Midweek Hotel Madness', discount: 1200 },
 { code: 'SMARTSTAY14', description: 'Smart Saver Hotel Promo', discount: 1400 },
 { code: 'FREEDOMFLY25', description: 'Freedom Flyer Promo', discount: 2500 },
 { code: 'FLYFREEDOM2200', description: 'Independence Flight Sale', discount: 400 }
];
type FormData = {
 method: string;
 couponCode?: string;
 cardNumber?: string;
 cardHolderName?: string;
 expiryDate?: string;
 cvv?: string;
 upiId?: string;
};
const schema = yup.object({
 method: yup.string().required('Select a payment method'),
 couponCode: yup.string().optional(),
 cardNumber: yup.string().when('method', {
   is: (val: string) => val === 'Credit Card' || val === 'Debit Card',
   then: (schema) =>
     schema.required('Card number is required').matches(/^\d{16}$/, 'Card number must be 16 digits'),
   otherwise: (schema) => schema.notRequired(),
 }),
 cardHolderName: yup.string().when('method', {
   is: (val: string) => val === 'Credit Card' || val === 'Debit Card',
   then: (schema) => schema.required('Card holder name is required'),
   otherwise: (schema) => schema.notRequired(),
 }),
 expiryDate: yup.string().when('method', {
   is: (val: string) => val === 'Credit Card' || val === 'Debit Card',
   then: (schema) =>
     schema.required('Expiry date is required').matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Invalid expiry date (MM/YY)'),
   otherwise: (schema) => schema.notRequired(),
 }),
 cvv: yup.string().when('method', {
   is: (val: string) => val === 'Credit Card' || val === 'Debit Card',
   then: (schema) => schema.required('CVV is required').matches(/^\d{3,4}$/, 'CVV must be 3 or 4 digits'),
   otherwise: (schema) => schema.notRequired(),
 }),
 upiId: yup.string().when('method', {
   is: 'UPI',
   then: (schema) =>
     schema.required('UPI ID is required').matches(/^[\w.-]{2,256}@[a-zA-Z]{2,64}$/, 'Enter a valid UPI ID (e.g., username@bankname)'),
   otherwise: (schema) => schema.notRequired(),
 }),
});
const Payment: React.FC = () => {
 const navigate = useNavigate();
 const location = useLocation();
 const pkg = location.state?.pkg;
 const flight = location.state?.flight;
 const hotel = location.state?.hotel;
 const bookingType = pkg ? 'Package' : flight ? 'Flight' : hotel ? 'Hotel' : 'Other';
 const baseAmount = pkg?.price
   ? parseFloat(pkg.price)
   : flight?.price
   ? flight.price
   : hotel?.pricePerNight
   ? hotel.pricePerNight * (hotel.roomsBooked ?? 1)
   : 7500;
 const gstRate = 0.12;
 const gstAmount = baseAmount * gstRate;
 const finalBaseAmount = baseAmount + gstAmount;
 const {
   register,
   handleSubmit,
   watch,
   formState: { errors }
 } = useForm<FormData>({ resolver: yupResolver(schema) as Resolver<FormData> });
 const method = watch('method');
 const selectedCouponCode = watch('couponCode');
 const [coupon, setCoupon] = useState<CouponState>({
   code: '',
   discount: 0,
   isValid: false,
   message: ''
 });
 const [paymentStatus, setPaymentStatus] = useState<'idle' | 'success' | 'failed'>('idle');
 const [isLoading, setIsLoading] = useState(false);
 const [errorMessage, setErrorMessage] = useState<string | null>(null);
 const [userId, setUserId] = useState<number>(0);
 let finalPaidAmount = finalBaseAmount;
 if (coupon.isValid) {
   finalPaidAmount =
     coupon.discount < 1
       ? finalPaidAmount * (1 - coupon.discount)
       : finalPaidAmount - coupon.discount;
 }
 finalPaidAmount = Math.max(0, finalPaidAmount);
 useEffect(() => {
   const token = localStorage.getItem('token');
   if (!token) return;
   try {
     const payload = JSON.parse(atob(token.split('.')[1]));
     const email: string = payload.email || payload.sub;
     axiosInstance
       .get(`/user-api/users/email/${email}`)
       .then((res) => {
         setUserId(res.data?.userId || 0);
       })
       .catch((err) => {
         console.error('Error fetching user ID:', err);
       });
   } catch (err) {
     console.error('JWT decode error:', err);
   }
 }, []);
 const onSubmit: SubmitHandler<FormData> = async (data) => {
   setIsLoading(true);
   setErrorMessage(null);
   const bookingId = Date.now();
   const paymentId = bookingId + 5000;
   const bookingPayload = {
     bookingId,
     userId,
     type: bookingType,
     status: 'Confirmed',
     paymentId,
     bookingDate: new Date().toISOString().split('T')[0],
     flightId: flight?.flightId ?? null,
     hotelId: hotel?.hotelId ?? null,
     roomsBooked: hotel?.roomsBooked ?? null,
     packageId: pkg?.packageID ?? null
   };
   try {
     const bookingRes = await axiosInstance.post('/bookings', bookingPayload);
     const createdBooking = bookingRes.data;
     const paymentPayload = {
       userId: createdBooking.userId,
       bookingId: createdBooking.bookingId,
       totalAmount: finalPaidAmount,
       status: 'Completed',
       paymentMethod: data.method,
       cardNumber: data.method === 'Credit Card' || data.method === 'Debit Card' ? data.cardNumber : undefined,
       cardHolderName: data.method === 'Credit Card' || data.method === 'Debit Card' ? data.cardHolderName : undefined,
       expiryDate: data.method === 'Credit Card' || data.method === 'Debit Card' ? data.expiryDate : undefined,
       cvv: data.method === 'Credit Card' || data.method === 'Debit Card' ? data.cvv : undefined,
       upiId: data.method === 'UPI' ? data.upiId : undefined,
     };
     await axiosInstance.post('/api/payments', paymentPayload);
     setPaymentStatus('success');
     setTimeout(() => {
       navigate('/invoice', {
         state: {
           booking: createdBooking,
           baseAmount,
           gstAmount,
           discountAmount: coupon.discount,
           couponApplied: coupon.code || undefined,
           paymentMethod: data.method,
           pkg,
           flight,
           hotel,
           status: 'Confirmed',
           totalAmount: finalPaidAmount,
           timestamp: new Date().toLocaleString()
         }
       });
     }, 1500);
   } catch (error: any) {
     setPaymentStatus('failed');
     if (error.response?.config.url.includes('/bookings')) {
       setErrorMessage(error.response?.data?.message || 'Booking failed.');
     } else if (error.response?.config.url.includes('/api/payments')) {
       setErrorMessage(error.response?.data?.message || 'Payment processing failed.');
     } else {
       setErrorMessage('An unexpected error occurred.');
     }
   } finally {
     setIsLoading(false);
   }
 };
 useEffect(() => {
   const selectedCoupon = availableCoupons.find((c) => c.code === selectedCouponCode);
   if (selectedCoupon && selectedCoupon.code !== '') {
     const discount =
       selectedCoupon.discount < 1
         ? baseAmount * selectedCoupon.discount
         : selectedCoupon.discount;
     setCoupon({
       code: selectedCoupon.code,
       discount,
       isValid: true,
       message: `Coupon applied: ${selectedCoupon.code}` // ✅ updated here
     });
   } else {
     setCoupon({ code: '', discount: 0, isValid: false, message: '' });
   }
 }, [selectedCouponCode, baseAmount]);
 return (
<Container fluid className="py-4">
<Row>
<Col>
<h3 className="text-center fw-bold" style={{ color: oceanBlue }}>
           Confirm Your {bookingType}
</h3>
<hr />
</Col>
</Row>
<Row>
<Col lg={6}>
         {paymentStatus === 'success' && (
<Alert variant="success">✅ Booking successful! Redirecting to invoice...</Alert>
         )}
         {paymentStatus === 'failed' && (
<Alert variant="danger">❌ Booking failed: {errorMessage}</Alert>
         )}
<PaymentForm
           method={method}
           isLoading={isLoading}
           errors={errors}
           coupon={coupon}
           availableCoupons={availableCoupons}
           register={register}
           handleSubmit={handleSubmit}
           onSubmit={onSubmit}
         />
</Col>
<Col lg={6}>
<PaymentSummary
           baseAmount={baseAmount}
           gstAmount={gstAmount}
           finalPaidAmount={finalPaidAmount}
           coupon={coupon}
         />
</Col>
</Row>
</Container>
 );
};
export default Payment;
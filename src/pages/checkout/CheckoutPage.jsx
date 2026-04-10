import { useEffect, useState } from 'react';
import axios from 'axios';

import CheckoutHeader from './CheckoutHeader';
import OrderSummary from './OrderSummary';

import './CheckoutPage.css';
import './CheckoutHeader.css';
import PaymentSummary from './PaymentSummary';

export default function CheckoutPage({ cart, loadCart }) {
	const [deliveryOptions, setDeliveryOptions] = useState([]);
	const [paymentSummary, setPaymentSummary] = useState(null);

	useEffect(() => {
		const fetchCheckoutData = async () => {
			const response = await axios.get(
				'/api/delivery-options?expand=estimatedDeliveryTime',
			);
			setDeliveryOptions(response.data);
		};

		fetchCheckoutData();
	}, []);

	useEffect(() => {
		const fetchPaymentSummary = async () => {
			const response = await axios.get('/api/payment-summary');
			setPaymentSummary(response.data);
		};

		fetchPaymentSummary();
	}, [cart]);

	return (
		<>
			<title>Checkout</title>
			<link
				rel='icon'
				type='image/svg+xml'
				href='cart-favicon.png'
			/>

			<CheckoutHeader totalItems={paymentSummary?.totalItems} />

			<div className='checkout-page'>
				<div className='page-title'>Review your order</div>

				<div className='checkout-grid'>
					<OrderSummary
						deliveryOptions={deliveryOptions}
						cart={cart}
						loadCart={loadCart}
					/>

					<PaymentSummary
						paymentSummary={paymentSummary}
						loadCart={loadCart}
					/>
				</div>
			</div>
		</>
	);
}

import { useEffect, useState, Fragment } from 'react';
import axios from 'axios';

import Header from '../../components/Header';

import './OrdersPage.css';
import OrdersGrid from './OrdersGrid';

export default function OrdersPage({ cart, loadCart }) {
	const [orders, setOrders] = useState([]);

	useEffect(() => {
		axios.get('/api/orders?expand=products').then(response => {
			setOrders(response.data);
		});
	}, []);

	return (
		<>
			<title>Orders</title>
			<link
				rel='icon'
				type='image/svg+xml'
				to='orders-favicon.png'
			/>

			<Header cart={cart} />

			<div className='orders-page'>
				<div className='page-title'>Your Orders</div>

				<OrdersGrid orders={orders} loadCart={loadCart} />
			</div>
		</>
	);
}

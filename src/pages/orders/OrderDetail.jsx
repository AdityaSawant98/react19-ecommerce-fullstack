import axios from 'axios';
import dayjs from 'dayjs';

export default function OrderDetail({ orderProduct, loadCart }) {
	const addToCart = async () => {
		await axios.post('/api/cart-items', {
			productId: orderProduct.product.id,
			quantity: 1,
		});
		await loadCart();
	};

	return (
		<div
			className='product-details'
			data-testid='order-product-details'>
			<div className='product-name'>{orderProduct.product.name}</div>
			<div className='product-delivery-date'>
				Arriving on:{' '}
				{dayjs(orderProduct.estimatedDeliveryTimeMs).format('MMMM D')}
			</div>
			<div className='product-quantity'>
				Quantity: {orderProduct.quantity}
			</div>
			<button className='buy-again-button button-primary'>
				<img
					className='buy-again-icon'
					src='images/icons/buy-again.png'
				/>
				<span
					className='buy-again-message'
					onClick={addToCart}>
					Add to Cart
				</span>
				
			</button>
		</div>
	);
}

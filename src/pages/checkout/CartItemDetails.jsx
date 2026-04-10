import { useState } from 'react';
import axios from 'axios';

import { formatMoney } from '../../utils/money';

export default function CartItemDetails({ cartItem, loadCart }) {
	const [quantity, setQuantity] = useState(cartItem.quantity);
	const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);

	const deleteCartItem = async () => {
		await axios.delete(`/api/cart-items/${cartItem.productId}`);
		await loadCart();
	};

	const updateQuantityInput = event => {
		setQuantity(event.target.value);
	};

	const updateQuantity = async () => {
		if (isUpdatingQuantity) {
			await axios.put(`/api/cart-items/${cartItem.productId}`, {
				quantity: Number(quantity),
			});
			await loadCart();
			setIsUpdatingQuantity(false);
		} else setIsUpdatingQuantity(true);
	};

	const updateQuantityFromKeyDown = event => {
		if (event.key === 'Enter') updateQuantity();
		else if (event.key === 'Escape') {
			setQuantity(cartItem.quantity);
			setIsUpdatingQuantity(false);
		}
	};

	return (
		<>
			<img
				className='product-image'
				data-testid='cart-item-image'
				src={cartItem.product.image}
			/>

			<div className='cart-item-details'>
				<div
					className='product-name'
					data-testid='cart-item-name'>
					{cartItem.product.name}
				</div>
				<div
					className='product-price'
					data-testid='cart-item-price'>
					{formatMoney(cartItem.product.priceCents)}
				</div>
				<div
					className='product-quantity'
					data-testid='cart-item-quantity'>
					<span>
						Quantity:{' '}
						{isUpdatingQuantity ? (
							<input
								type='text'
								style={{
									width: '50px',
									opacity: quantity ? 1 : 0,
								}}
								value={quantity}
								onChange={updateQuantityInput}
								onKeyDown={updateQuantityFromKeyDown}
							/>
						) : (
							<span className='quantity-label'>
								{cartItem.quantity}
							</span>
						)}
					</span>
					<span
						className='update-quantity-link link-primary'
						onClick={updateQuantity}>
						Update
					</span>
					<span
						className='delete-quantity-link link-primary'
						data-testid='cart-item-delete-quantity-link'
						onClick={deleteCartItem}>
						Delete
					</span>
				</div>
			</div>
		</>
	);
}

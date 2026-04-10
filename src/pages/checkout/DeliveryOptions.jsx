import axios from 'axios';
import dayjs from 'dayjs';

import { formatMoney } from '../../utils/money';

export default function DeliveryOptions({
	deliveryOptions,
	cartItem,
	loadCart,
}) {
	return (
		<div className='delivery-options'>
			<div className='delivery-options-title'>
				Choose a delivery option:
			</div>
			{deliveryOptions.map(deliveryOption => {
				let priceString = 'FREE Shipping';

				if (deliveryOption.priceCents > 0) {
					priceString = `${formatMoney(
						deliveryOption.priceCents,
					)} - Shipping;`;
				}

				const updateDeliveryOptions = async () => {
					await axios.put(`/api/cart-items/${cartItem.productId}`, {
						deliveryOptionId: deliveryOption.id,
					});
					await loadCart();
				};

				return (
					<div
						key={deliveryOption.id}
						className='delivery-option'
						data-testid='delivery-option'
						onClick={updateDeliveryOptions}>
						<input
							type='radio'
							checked={
								deliveryOption.id === cartItem.deliveryOptionId
							}
							className='delivery-option-input'
							data-testid='delivery-option-input'
							name={`delivery-options-${cartItem.productId}`}
							readOnly
						/>
						<div>
							<div className='delivery-option-date'>
								{dayjs(
									deliveryOption.estimatedDeliveryTimeMs,
								).format('dddd, MMMM D')}
							</div>
							<div className='delivery-option-description'></div>
							<div className='delivery-option-price'>
								{priceString}
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}

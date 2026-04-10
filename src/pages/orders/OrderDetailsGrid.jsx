import { Fragment } from 'react';
import { Link } from 'react-router';

import OrderDetail from './OrderDetail';

export default function OrderDetailsGrid({ order, loadCart }) {
	return (
		<div className='order-details-grid'>
			{order.products.map(orderProduct => {
				return (
					<Fragment key={orderProduct.product.id}>
						<div className='product-image-container'>
							<img src={orderProduct.product.image} />
						</div>

						<OrderDetail
							orderProduct={orderProduct}
							loadCart={loadCart}
						/>

						<div className='product-actions'>
							<Link
								to={`/tracking/${order.id}/${orderProduct.product.id}`}>
								<button className='track-package-button button-secondary'>
									Track package
								</button>
							</Link>
						</div>
					</Fragment>
				);
			})}
		</div>
	);
}

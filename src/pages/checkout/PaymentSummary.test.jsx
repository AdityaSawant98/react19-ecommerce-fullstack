import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';

import axios from 'axios';

import PaymentSummary from './PaymentSummary';

vi.mock('axios');

describe('PaymentSummary component', () => {
	let paymentSummary;
	let loadCart;
	let user;

	beforeEach(() => {
		loadCart = vi.fn();
		user = userEvent.setup();

		paymentSummary = {
			totalItems: 3,
			productCostCents: 4275,
			shippingCostCents: 499,
			totalCostBeforeTaxCents: 4774,
			taxCents: 477,
			totalCostCents: 5251,
		};

		function Location() {
			const location = useLocation();
			return (
				<div data-testid='location-display'>{location.pathname}</div>
			);
		}

		render(
			<>
				<PaymentSummary
					paymentSummary={paymentSummary}
					loadCart={loadCart}
				/>
				<Location />
			</>,
			{ wrapper: MemoryRouter },
		);
	});

	it('displays the payment summary correctly', () => {
		expect(screen.getByText('Items (3):')).toBeInTheDocument();

		// There are multiple ways to check the text inside an element.
		// 1. within() + getByText() + toBeInTheDocument()
		expect(
			within(
				screen.getByTestId('payment-summary-product-cost'),
			).getByText('$42.75'),
		).toBeInTheDocument();

		// 2. getByTestId() + toHaveTextContent()
		// (toHaveTextContent() checks the text inside an element)
		// This solution is a little cleaner in this case.
		expect(
			screen.getByTestId('payment-summary-shipping-cost'),
		).toHaveTextContent('$4.99');

		expect(
			screen.getByTestId('payment-summary-total-before-tax'),
		).toHaveTextContent('$47.74');

		expect(screen.getByTestId('payment-summary-tax')).toHaveTextContent(
			'$4.77',
		);

		expect(screen.getByTestId('payment-summary-total')).toHaveTextContent(
			'$52.51',
		);
	});

	it('places an order', async () => {
		await user.click(screen.getByTestId('place-order-button'));

		expect(axios.post).toHaveBeenCalledWith('/api/orders');
		expect(loadCart).toHaveBeenCalled();
		expect(screen.getByTestId('location-display')).toHaveTextContent(
			'/orders',
		);
	});
});

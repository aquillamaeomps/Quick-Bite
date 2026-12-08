
import { useState } from 'react';

function CheckOut({ cart, onBack, onPlaceOrder }) {
    const [paymentMethod, setPaymentMethod] = useState('Cash');

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handleSubmit = () => {
        if (cart.length === 0) return;

        onPlaceOrder(paymentMethod);
    };

    return (
        <section>
            <div className="section-heading">
                <div>
                    <h1>Checkout</h1>
                    <p>Make sure everything looks right before you place it.</p>
                </div>
            </div>

            <div className="checkout-layout">
                <div className="checkout-card">
                    <h3>Order Summary</h3>

                    {cart.map((item) => (
                        <div className="checkout-item" key={item.id}>
                            <span>
                                {item.name} × {item.quantity}
                            </span>

                            <strong>
                                ₱{(
                                    item.price * item.quantity
                                ).toFixed(2)}
                            </strong>
                        </div>
                    ))}

                    <div className="checkout-total">
                        <span>Total</span>
                        <strong>₱{total.toFixed(2)}</strong>
                    </div>
                </div>

                <div className="checkout-card">
                    <h3>Payment Method</h3>

                    <label className="payment-option">
                        <input
                            type="radio"
                            name="payment"
                            value="Cash"
                            checked={paymentMethod === 'Cash'}
                            onChange={(e) =>
                                setPaymentMethod(e.target.value)
                            }
                        />

                        <i className="bi bi-cash"></i>
                        <span>Cash</span>
                    </label>

                    <label className="payment-option">
                        <input
                            type="radio"
                            name="payment"
                            value="GCash"
                            checked={paymentMethod === 'GCash'}
                            onChange={(e) =>
                                setPaymentMethod(e.target.value)
                            }
                        />

                        <i className="bi bi-wallet2"></i>
                        <span>GCash</span>
                    </label>

                    <button
                        className="primary-button"
                        onClick={handleSubmit}
                        disabled={cart.length === 0}
                    >
                        Place Order
                    </button>

                    <button
                        className="back-button"
                        onClick={onBack}
                    >
                        Back to Cart
                    </button>
                </div>
            </div>
        </section>
    );
}

export default CheckOut;

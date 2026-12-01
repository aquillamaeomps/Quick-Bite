
import { useNavigate } from 'react-router-dom';

function FoodCart({
    cart,
    onUpdateQuantity,
    onRemove,
    onCheckout
}) {
    const navigate = useNavigate();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <section className="cart-page">

            <button
                className="back-button"
                onClick={() => navigate('/home')}
            >
                <i className="bi bi-arrow-left"></i>
                Go Back
            </button>

            <div className="section-heading">
                <div>
                    <h1>My Cart</h1>
                    <p>Review your selected meals.</p>
                </div>
            </div>

            {cart.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-cart3"></i>
                    <h3>Your cart is empty</h3>
                    <p>Add meals from the food menu to get started.</p>

                    <button
                        className="primary-button"
                        onClick={() => navigate('/food-menu')}
                    >
                        Browse Food Menu
                    </button>
                </div>
            ) : (
                <>
                    <div className="cart-list">

                        {cart.map((item) => (
                            <div className="cart-item" key={item.id}>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>

                                    <p>
                                        ₱{Number(item.price).toFixed(2)}
                                    </p>

                                    <div className="quantity-control">
                                        <button
                                            onClick={() =>
                                                onUpdateQuantity(item.id, -1)
                                            }
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                onUpdateQuantity(item.id, 1)
                                            }
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="cart-item-actions">
                                    <strong>
                                        ₱{(
                                            item.price * item.quantity
                                        ).toFixed(2)}
                                    </strong>

                                    <button
                                        className="remove-item"
                                        onClick={() => onRemove(item.id)}
                                        title="Remove item"
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </div>

                            </div>
                        ))}

                    </div>

                    <div className="cart-summary">

                        <div className="summary-row">
                            <span>Total Amount</span>
                            <strong>₱{total.toFixed(2)}</strong>
                        </div>

                        <button
                            className="primary-button"
                            onClick={onCheckout}
                        >
                            Proceed to Checkout
                            <i className="bi bi-arrow-right"></i>
                        </button>

                    </div>
                </>
            )}

        </section>
    );
}

export default FoodCart;

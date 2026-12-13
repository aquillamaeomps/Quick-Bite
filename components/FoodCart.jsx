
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
            </button>

            <div className="section-heading">
                <div>
                    <h1>My Cart</h1>
                    <p>Take a look at your order before checkout.</p>
                </div>
            </div>

            {cart.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-cart3"></i>
                    <h3>Your cart is empty</h3>
                    <p>Pick something from the menu and it’ll show up here.</p>

                    <button
                        className="primary-button"
                        onClick={() => navigate('/food-menu')}
                    >
                        Browse the menu
                    </button>
                </div>
            ) : (
                <>
                    <div className="cart-list">

                        {cart.map((item) => (
                            <div className="cart-item" key={item.id}>

                                {item.image ? (
                                    <img src={item.image} alt={item.name} />
                                ) : (
                                    <div className="cart-item-image-placeholder" aria-hidden="true"></div>
                                )}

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
                            <span>Total</span>
                            <strong>₱{total.toFixed(2)}</strong>
                        </div>

                        <button
                            className="primary-button"
                            onClick={onCheckout}
                        >
                            Checkout
                            <i className="bi bi-arrow-right"></i>
                        </button>

                    </div>
                </>
            )}

        </section>
    );
}

export default FoodCart;

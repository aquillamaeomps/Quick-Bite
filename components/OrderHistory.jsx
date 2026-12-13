
import { useNavigate } from 'react-router-dom';
import OrderStatus from './OrderStatus';

function OrderHistory({ orders, onDeleteOrder }) {
    const navigate = useNavigate();

    return (
        <section className="history-page">

            <button
                className="back-button"
                onClick={() => navigate('/home')}
            >
                <i className="bi bi-arrow-left"></i>
            </button>

            <div className="section-heading">
                <div>
                    <h1>Order History</h1>
                    <p>All your orders, including current orders, will appear here.</p>
                </div>
            </div>

            {orders.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-receipt"></i>
                    <h3>No orders yet</h3>
                    <p>You haven’t placed an order yet.</p>

                    <button
                        className="primary-button"
                        onClick={() => navigate('/food-menu')}
                    >
                        Browse the menu
                    </button>
                </div>
            ) : (
                <div className="history-list">

                    {orders.map((order) => (
                        <div className="history-card" key={order.id}>

                            <div className="history-top">
                                <div>
                                    <span className="history-id">
                                        ORDER #{order.id}
                                    </span>

                                    <p>{order.date}</p>
                                </div>

                                <OrderStatus status={order.status} />
                            </div>

                            <div className="history-queue">
                                <span>Queue Number</span>
                                <strong>{order.queueNumber || '---'}</strong>
                            </div>

                            <div className="history-details">
                                {order.items.map((item, index) => (
                                    <p key={item.id || index}>
                                        {item.name} × {item.quantity}
                                    </p>
                                ))}
                            </div>

                            <div className="history-bottom">
                                <span>{order.paymentMethod}</span>

                                <strong>
                                    ₱{Number(order.total).toFixed(2)}
                                </strong>
                            </div>

                            <button
                                type="button"
                                className="history-delete-button"
                                onClick={() => onDeleteOrder(order.id)}
                                aria-label={`Delete order ${order.id}`}
                            >
                                <i className="bi bi-trash3" aria-hidden="true"></i>
                                Delete order
                            </button>
                        </div>
                    ))}

                </div>
            )}

        </section>
    );
}

export default OrderHistory;

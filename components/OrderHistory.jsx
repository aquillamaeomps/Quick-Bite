
import { useNavigate } from 'react-router-dom';

function OrderHistory({ orders }) {
    const navigate = useNavigate();

    return (
        <section className="history-page">

            <button
                className="back-button"
                onClick={() => navigate('/home')}
            >
                <i className="bi bi-arrow-left"></i>
                Go Back
            </button>

            <div className="section-heading">
                <div>
                    <h1>Order History</h1>
                    <p>View your previous orders.</p>
                </div>
            </div>

            {orders.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-receipt"></i>
                    <h3>No orders yet</h3>
                    <p>Your orders will appear here.</p>

                    <button
                        className="primary-button"
                        onClick={() => navigate('/food-menu')}
                    >
                        Browse Food Menu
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

                                <span className="order-status">
                                    {order.status}
                                </span>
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

                        </div>
                    ))}

                </div>
            )}

        </section>
    );
}

export default OrderHistory;

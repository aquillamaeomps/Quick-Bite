
import React from 'react';

function QueueNumber({ queueNumber, order, onBack }) {
    const currentOrder = order || {};
    const items = currentOrder.items || [];

    const total = currentOrder.total ??
        items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

    const displayQueueNumber =
        queueNumber || currentOrder.queueNumber || '---';

    return (
        <section className="queue-page">

            <button className="queue-back-button" onClick={onBack}>
                <i className="bi bi-arrow-left"></i>
                Go Back
            </button>

            <div className="queue-header">
                <div>
                    <span className="queue-eyebrow">QUICK BYTE / ORDER TRACKING</span>
                    <h1>Order Confirmation</h1>
                    <p>Your order has been successfully placed.</p>
                </div>

                <div className="queue-success-badge">
                    <i className="bi bi-check-circle-fill"></i>
                    Order Confirmed
                </div>
            </div>

            <div className="queue-layout">

                {/* LEFT PANEL - ORDER DETAILS */}

                <div className="queue-details-panel">

                    <div className="queue-section-heading">
                        <div>
                            <h2>Order Summary</h2>
                            <p>Here's a breakdown of your order.</p>
                        </div>

                        <i className="bi bi-receipt"></i>
                    </div>

                    <div className="queue-items-list">
                        {items.length > 0 ? (
                            items.map((item, index) => (
                                <div
                                    className="queue-order-item"
                                    key={item.id || index}
                                >
                                    <div className="queue-item-info">
                                        <h4>{item.name || item.title}</h4>
                                        <p>Quantity: {item.quantity}</p>
                                    </div>

                                    <strong>
                                        ₱{(
                                            Number(item.price) *
                                            Number(item.quantity)
                                        ).toFixed(2)}
                                    </strong>
                                </div>
                            ))
                        ) : (
                            <p className="queue-empty">
                                No order items available.
                            </p>
                        )}
                    </div>

                    <div className="queue-total">
                        <span>Total Amount</span>
                        <strong>₱{Number(total).toFixed(2)}</strong>
                    </div>

                    <div className="queue-information">

                        <div className="queue-info-row">
                            <div>
                                <i className="bi bi-credit-card"></i>
                                <span>Payment Method</span>
                            </div>

                            <strong>
                                {currentOrder.paymentMethod || 'Not specified'}
                            </strong>
                        </div>

                        <div className="queue-info-row">
                            <div>
                                <i className="bi bi-clock-history"></i>
                                <span>Order Status</span>
                            </div>

                            <strong className="queue-status">
                                {currentOrder.status || 'Pending'}
                            </strong>
                        </div>

                        <div className="queue-info-row">
                            <div>
                                <i className="bi bi-calendar3"></i>
                                <span>Order Date</span>
                            </div>

                            <strong>
                                {currentOrder.date ||
                                    new Date().toLocaleString()}
                            </strong>
                        </div>

                    </div>

                </div>

                {/* RIGHT PANEL - QUEUE NUMBER */}

                <div className="queue-number-panel">

                    <div className="queue-panel-top">
                        <span>YOUR QUEUE NUMBER</span>
                        <i className="bi bi-ticket-perforated"></i>
                    </div>

                    <div className="queue-number-content">

                        <div className="queue-number-decoration">
                            <span>QB</span>
                        </div>

                        <h2>{displayQueueNumber}</h2>

                        <div className="queue-gold-divider"></div>

                        <p>
                            Please keep this number and wait
                            for your order to be called.
                        </p>

                    </div>

                    <div className="queue-panel-bottom">
                        <i className="bi bi-check-circle"></i>
                        <span>Order Successfully Placed</span>
                    </div>

                </div>

            </div>

            <div className="queue-footer">
                <i className="bi bi-heart-fill"></i>
                Thank you for choosing Quick Byte.
            </div>

        </section>
    );
}

export default QueueNumber;

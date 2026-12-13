function OrderNotification({ message, onClose }) {
    if (!message) return null;

    return (
        <div className="order-notification" role="status" aria-live="polite">
            <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
            <span>{message}</span>
            {onClose && (
                <button type="button" onClick={onClose} aria-label="Dismiss notification">
                    <i className="bi bi-x-lg" aria-hidden="true"></i>
                </button>
            )}
        </div>
    );
}

export default OrderNotification;
 
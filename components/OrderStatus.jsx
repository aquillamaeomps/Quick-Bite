function OrderStatus({ status = 'Pending', className = '' }) {
    const normalizedStatus = String(status).trim() || 'Pending';
    const statusClass = normalizedStatus.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    return (
        <span className={`order-status order-status-${statusClass} ${className}`.trim()}>
            {normalizedStatus}
        </span>
    );
}

export default OrderStatus;

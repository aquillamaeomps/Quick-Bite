import { useCallback, useEffect, useMemo, useState } from 'react';
import { FoodMenu } from '../components/FoodMenu';
import { OrderHistory } from '../components/OrderHistory';
import { OrderStatus } from '../components/OrderStatus';
import { QueueNumber } from '../components/QueueNumber';

const API_BASE = 'http://localhost:5000/api';

export function CustomerMenu({ user, onRequireLogin }) {
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState('');

  const [cart, setCart] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState('');

  const [activeOrder, setActiveOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState('');

  const fetchMenu = useCallback(async () => {
    setMenuLoading(true);
    setMenuError('');
    try {
      const res = await fetch(`${API_BASE}/menu`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load menu');
      setMenuItems(Array.isArray(data) ? data : data.items || data.menu || []);
    } catch (err) {
      setMenuError(err.message || 'Unable to fetch menu');
    } finally {
      setMenuLoading(false);
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    if (!user?.id) {
      setOrders([]);
      return;
    }
    setOrdersLoading(true);
    setOrdersError('');
    try {
      const res = await fetch(`${API_BASE}/orders?userId=${encodeURIComponent(user.id)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load orders');

      const list = Array.isArray(data) ? data : data.orders || [];
      const mine = list.filter((o) => o.user_id === undefined || Number(o.user_id) === Number(user.id));
      setOrders(mine);

      if (mine.length > 0) {
        setActiveOrder((prev) => {
          if (!prev) return mine[0];
          const refreshed = mine.find((item) => item.id === prev.id);
          return refreshed || prev;
        });
      }
    } catch (err) {
      setOrdersError(err.message || 'Unable to fetch orders');
    } finally {
      setOrdersLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  function handleAddToCart(item) {
    setOrderSuccess('');
    setOrderError('');
    setCart((prev) => {
      const existing = prev.find((entry) => entry.menu_item_id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.menu_item_id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          menu_item_id: item.id,
          name: item.name,
          price: Number(item.price || 0),
          quantity: 1,
        },
      ];
    });
  }

  function handleUpdateQty(menuItemId, delta) {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.menu_item_id === menuItemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }

  const cartTotal = useMemo(
    () => cart.reduce((sum, entry) => sum + Number(entry.price || 0) * entry.quantity, 0),
    [cart]
  );

  async function handlePlaceOrder(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!user) {
      setOrderError('Please sign in as a customer to submit your order.');
      if (onRequireLogin) onRequireLogin();
      return;
    }

    setSubmitting(true);
    setOrderError('');
    setOrderSuccess('');

    try {
      const payload = {
        user_id: user.id,
        customer_name: user.name,
        items: cart.map((entry) => ({
          menu_item_id: entry.menu_item_id,
          quantity: entry.quantity,
        })),
      };

      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to place order');

      const createdOrder = data.order || data;
      setActiveOrder(createdOrder);
      setCart([]);
      setOrderSuccess(
        `Order #${createdOrder.id} placed! Queue #${createdOrder.queue_number ?? createdOrder.id}.`
      );
      await fetchOrders();
    } catch (err) {
      setOrderError(err.message || 'Unable to submit order');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ marginTop: '1.25rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '1rem',
          alignItems: 'start',
        }}
      >
        <FoodMenu
          items={menuItems}
          loading={menuLoading}
          error={menuError}
          onAddToCart={handleAddToCart}
        />

        <div>
          <section style={{ padding: '1rem', border: '1px solid #ccc', marginBottom: '1rem' }}>
            <h3>Your Order Cart</h3>

            {cart.length === 0 ? (
              <p style={{ color: '#666' }}>Your cart is empty.</p>
            ) : (
              <form onSubmit={handlePlaceOrder}>
                <div style={{ display: 'grid', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  {cart.map((entry) => (
                    <div
                      key={entry.menu_item_id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingBottom: '0.4rem',
                        borderBottom: '1px solid #eee',
                        gap: '0.5rem',
                      }}
                    >
                      <div>
                        <strong>{entry.name}</strong>
                        <div style={{ fontSize: '0.85rem', color: '#555' }}>
                          ₱{entry.price.toFixed(2)} each
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(entry.menu_item_id, -1)}
                        >
                          -
                        </button>
                        <span>{entry.quantity}</span>
                        <button
                          type="button"
                          onClick={() => handleUpdateQty(entry.menu_item_id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ fontWeight: 'bold', marginBottom: '0.75rem' }}>
                  Total: ₱{cartTotal.toFixed(2)}
                </div>

                {orderError && (
                  <p role="alert" style={{ color: '#d32f2f', marginBottom: '0.5rem' }}>
                    {orderError}
                  </p>
                )}
                {orderSuccess && (
                  <p style={{ color: '#2e7d32', marginBottom: '0.5rem' }}>{orderSuccess}</p>
                )}

                {user ? (
                  <button type="submit" disabled={submitting}>
                    {submitting ? 'Placing Order...' : 'Place Order'}
                  </button>
                ) : (
                  <button type="button" onClick={onRequireLogin}>
                    Sign In to Place Order
                  </button>
                )}
              </form>
            )}
          </section>

          <QueueNumber order={activeOrder} />
          <OrderStatus
            order={activeOrder}
            onRefresh={fetchOrders}
            loading={ordersLoading}
          />
        </div>
      </div>

      {user && (
        <OrderHistory
          orders={orders}
          loading={ordersLoading}
          error={ordersError}
          onSelectOrder={(ord) => setActiveOrder(ord)}
          onRefresh={fetchOrders}
        />
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
    useNavigate,
    Outlet
} from 'react-router-dom';

import CheckOut from '../components/CheckOut';
import FoodCart from '../components/FoodCart';
import FoodMenu from '../components/FoodMenu';
import OrderHistory from '../components/OrderHistory';
import OrderNotification from '../components/OrderNotification';
import Sidebar from '../components/Sidebar';
import QueueNumber from '../components/QueueNumber';


import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './customerDashboard';

const foods = [
    {
        id: 'classic-beef-burger',
        name: 'Classic Beef Burger',
        category: 'Burgers',
        description: 'Juicy beef, cheddar, lettuce, and our house sauce.',
        price: 189
    },
    {
        id: 'creamy-carbonara',
        name: 'Creamy Carbonara',
        category: 'Pasta',
        description: 'Creamy parmesan sauce with crispy bacon.',
        price: 220
    },
    {
        id: 'pepperoni-pizza',
        name: 'Pepperoni Pizza',
        category: 'Pizza',
        description: 'Stone-baked crust, mozzarella, and pepperoni.',
        price: 299
    },
    {
        id: 'crispy-chicken-rice',
        name: 'Crispy Chicken Rice',
        category: 'Chicken',
        description: 'Crunchy chicken, warm rice, and a little gravy.',
        price: 175
    },
    {
        id: 'golden-fries',
        name: 'Golden Fries',
        category: 'Sides',
        description: 'Hot, crisp, and ready for sharing (or not).',
        price: 95
    },
    {
        id: 'iced-milk-tea',
        name: 'Iced Milk Tea',
        category: 'Drinks',
        description: 'A chilled, creamy pick-me-up between classes.',
        price: 110
    }
];

function CustomerLayout() {
    return (
        <div className="customer-layout">
            <Sidebar />

            <main className="customer-main">
                <Outlet />
            </main>
        </div>
    );
}

function readSaved(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

function AdminDashboard({ orders, onUpdateStatus }) {
    const user = readSaved('user', null);
    if (user?.role !== 'admin') return <Navigate to="/login" replace />;

    return (
        <main className="admin-page">
            <header className="admin-header">
                <div><p>QUICK-BITE ADMIN</p><h1>Order Dashboard</h1></div>
                <button className="admin-logout" onClick={() => { localStorage.removeItem('user'); window.location.assign('/login'); }}>Log out</button>
            </header>
            <section className="admin-orders">
                <h2>Recent orders <span>{orders.length}</span></h2>
                {orders.length === 0 ? <p className="admin-empty">No orders yet. New customer orders will appear here.</p> : orders.map((order) => (
                    <article className="admin-order" key={order.id}>
                        <div><strong>Queue #{order.queueNumber}</strong><small>{order.date}</small></div>
                        <div>{order.items.map((item) => `${item.name} × ${item.quantity}`).join(', ')}</div>
                        <strong>₱{Number(order.total).toFixed(2)}</strong>
                        <select
                            value={order.status}
                            onChange={(event) =>
                                onUpdateStatus(order.id, event.target.value)
                            }
                            aria-label={`Update status for queue ${order.queueNumber}`}
                        >
                            <option value="Pending">Pending</option>
                            <option value="Ready">Ready</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </article>
                ))}
            </section>
        </main>
    );
}

function AppRoutes() {
    const navigate = useNavigate();

    const [cart, setCart] = useState(() => readSaved('quickBiteCart', []));
    const [orders, setOrders] = useState(() => readSaved('quickBiteOrders', []));
    const [notification, setNotification] = useState('');

    useEffect(() => { localStorage.setItem('quickBiteCart', JSON.stringify(cart)); }, [cart]);
    useEffect(() => { localStorage.setItem('quickBiteOrders', JSON.stringify(orders)); }, [orders]);

    const addToCart = (food) => {
        setCart((currentCart) => {
            const itemExists = currentCart.some(
                (item) => item.id === food.id
            );

            if (!itemExists) {
                return [...currentCart, { ...food, quantity: 1 }];
            }

            return currentCart.map((item) =>
                item.id === food.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        });
    };

    const updateQuantity = (foodId, change) => {
        setCart((currentCart) =>
            currentCart
                .map((item) =>
                    item.id === foodId
                        ? { ...item, quantity: item.quantity + change }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const placeOrder = (paymentMethod) => {
        if (cart.length === 0) return;

        const order = {
            id: Date.now(),
            queueNumber: String(
                Math.floor(100 + Math.random() * 900)
            ),
            date: new Date().toLocaleString(),
            status: 'Pending',
            paymentMethod,
            items: cart,
            total: cart.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            )
        };

        setOrders((currentOrders) => [order, ...currentOrders]);
        setCart([]);
        setNotification('Order placed. Your current order is available in My Orders.');

        navigate('/my-orders');
    };

    const updateOrderStatus = (orderId, status) => {
        setOrders((currentOrders) =>
            currentOrders.map((order) =>
                order.id === orderId
                    ? { ...order, status }
                    : order
            )
        );
    };

    const deleteOrder = (orderId) => {
        setOrders((currentOrders) =>
            currentOrders.filter((order) => order.id !== orderId)
        );
    };

    const currentOrders = orders.filter(
        (order) => !['Completed', 'Cancelled'].includes(order.status)
    );

    return (
        <>
            <OrderNotification
                message={notification}
                onClose={() => setNotification('')}
            />
            <Routes>
            <Route
                path="/"
                element={<Navigate to="/login" replace />}
            />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
                path="/admin"
                element={
                    <AdminDashboard
                        orders={orders}
                        onUpdateStatus={updateOrderStatus}
                    />
                }
            />

            <Route element={<CustomerLayout />}>
                <Route
                    path="/home"
                    element={<StudentDashboard />}
                />

                <Route
                    path="/food-menu"
                    element={
                        <FoodMenu
                            foods={foods}
                            onAddToCart={addToCart}
                        />
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <FoodCart
                            cart={cart}
                            onUpdateQuantity={updateQuantity}
                            onRemove={(id) =>
                                setCart((items) =>
                                    items.filter((item) => item.id !== id)
                                )
                            }
                            onCheckout={() => navigate('/checkout')}
                        />
                    }
                />

                <Route
                    path="/checkout"
                    element={
                        <CheckOut
                            cart={cart}
                            onBack={() => navigate('/cart')}
                            onPlaceOrder={placeOrder}
                        />
                    }
                />

                <Route
                    path="/my-orders"
                    element={
                        currentOrders.length > 0 ? (
                            <QueueNumber
                                order={currentOrders[0]}
                                queueNumber={currentOrders[0].queueNumber}
                                onBack={() => navigate('/home')}
                            />
                        ) : (
                            <section className="history-page">
                                <button
                                    className="back-button"
                                    onClick={() => navigate('/home')}
                                >
                                    <i className="bi bi-arrow-left"></i>
                                </button>
                                <div className="section-heading">
                                    <div>
                                        <h1>My Orders</h1>
                                        <p>Your current order will appear here.</p>
                                    </div>
                                </div>
                                <div className="empty-state">
                                    <i className="bi bi-receipt"></i>
                                    <h3>No current order</h3>
                                    <p>You don’t have an active order right now.</p>
                                    <button
                                        className="primary-button"
                                        onClick={() => navigate('/food-menu')}
                                    >
                                        Browse the menu
                                    </button>
                                </div>
                            </section>
                        )
                    }
                />

                <Route
                    path="/order-history"
                    element={
                        <OrderHistory orders={orders} onDeleteOrder={deleteOrder} />
                    }
                />
            </Route>

            <Route
                path="*"
                element={<Navigate to="/home" replace />}
            />
            </Routes>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    );
}

export default App;

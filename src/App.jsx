
import { useState } from 'react';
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


import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './customerDashboard';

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

function AppRoutes() {
    const navigate = useNavigate();

    const [cart, setCart] = useState([]);
    const [orders, setOrders] = useState([]);
    const [notification, setNotification] = useState('');

    const foods = [];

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
        setNotification('Order placed. Check Order History for the details.');

        navigate('/order-history');
    };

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
                    path="/order-history"
                    element={
                        <OrderHistory orders={orders} />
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

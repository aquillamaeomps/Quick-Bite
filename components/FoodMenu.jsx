
import { useNavigate } from 'react-router-dom';
import FoodCard from './FoodCard';

function FoodMenu({ foods, onAddToCart }) {
    const navigate = useNavigate();

    return (
        <section className="food-menu-section">

            <button
                className="back-button"
                onClick={() => navigate('/home')}
            >
                <i className="bi bi-arrow-left"></i>
                Go Back
            </button>

            <div className="section-heading">
                <div>
                    <h1>Food Menu</h1>
                    <p>Choose your favorite meals for today.</p>
                </div>
            </div>

            {foods.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-cup-hot"></i>
                    <h3>No meals available</h3>
                    <p>Please check again later.</p>
                </div>
            ) : (
                <div className="food-grid">
                    {foods.map((food) => (
                        <FoodCard
                            key={food.id}
                            food={food}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>
            )}

        </section>
    );
}

export default FoodMenu;

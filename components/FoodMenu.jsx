

import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FoodCard from './FoodCard';
import FoodSearch from './FoodSearch';

function FoodMenu({ foods, onAddToCart }) {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const filteredFoods = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return foods;

        return foods.filter((food) =>
            [food.name, food.category, food.description]
                .filter(Boolean)
                .some((value) => String(value).toLowerCase().includes(query))
        );
    }, [foods, search]);

    return (
        <section className="food-menu-section">

            <button
                className="back-button"
                onClick={() => navigate('/home')}
            >
                <i className="bi bi-arrow-left"></i>
                
            </button>

            <div className="section-heading">
                <div>
                    <h1>Food Menu</h1>
                    <p>Find something good for your break.</p>
                </div>
            </div>

            <FoodSearch value={search} onChange={setSearch} />

            {foods.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-cup-hot"></i>
                    <h3>Nothing on the menu yet</h3>
                    <p>Check back a little later.</p>
                </div>
            ) : filteredFoods.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-search"></i>
                    <h3>We couldn't find that</h3>
                    <p>Try another meal or search term.</p>
                </div>
            ) : (
                <div className="food-grid">
                    {filteredFoods.map((food) => (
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

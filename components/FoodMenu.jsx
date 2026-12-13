

import { useMemo, useState } from 'react';
import FoodCard from './FoodCard';
import FoodSearch from './FoodSearch';

function FoodMenu({ foods, onAddToCart }) {
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const categories = useMemo(
        () => ['All', ...new Set(foods.map((food) => food.category).filter(Boolean))],
        [foods]
    );

    const filteredFoods = useMemo(() => {
        const query = search.trim().toLowerCase();
        return foods.filter((food) => {
            const matchesCategory =
                activeCategory === 'All' || food.category === activeCategory;
            const matchesSearch = !query ||
                [food.name, food.category, food.description]
                .filter(Boolean)
                .some((value) => String(value).toLowerCase().includes(query));

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, foods, search]);

    return (
        <section className="food-menu-section">
            <div className="food-menu-intro">
                <div>
                    <span className="food-menu-eyebrow">FRESH FROM THE CANTEEN</span>
                    <h1>Good food, right on time.</h1>
                </div>
                <FoodSearch value={search} onChange={setSearch} />
            </div>

            <div className="food-category-filters" aria-label="Filter menu by category">
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        className={`food-category-filter ${activeCategory === category ? 'active' : ''}`}
                        onClick={() => setActiveCategory(category)}
                        aria-pressed={activeCategory === category}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="food-menu-results">
                <h2>{activeCategory === 'All' ? "Today's favorites" : activeCategory}</h2>
                <span>{filteredFoods.length} {filteredFoods.length === 1 ? 'dish' : 'dishes'}</span>
            </div>

            {foods.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-cup-hot"></i>
                    <h3>We’re still setting the table</h3>
                    <p>There aren’t any dishes on the menu just yet. Check back soon.</p>
                </div>
            ) : filteredFoods.length === 0 ? (
                <div className="empty-state">
                    <i className="bi bi-search"></i>
                    <h3>No dishes found</h3>
                    <p>Try another search or choose a different category.</p>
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

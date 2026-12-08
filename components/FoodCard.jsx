
function FoodCard({ food, onAddToCart }) {
    return (
        <div className="food-card">
            <div className="food-info">
                <span className="food-category">
                    {food.category}
                </span>
                <h3>{food.name}</h3>
                <p>{food.description}</p>

                <div className="food-card-bottom">
                    <strong>
                        ₱{Number(food.price).toFixed(2)}
                    </strong>

                    <button onClick={() => onAddToCart(food)}>
                        <i className="bi bi-plus"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default FoodCard;


function FoodCard({ food, onAddToCart }) {
    return (
        <article className="food-card">
            <div className="food-card-art" aria-hidden="true"></div>
            <div className="food-card-content">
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
                        Add
                    </button>
                </div>
            </div>
        </article>
    );
}

export default FoodCard;

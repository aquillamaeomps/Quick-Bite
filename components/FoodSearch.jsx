function FoodSearch({ value, onChange }) {
    return (
        <label className="food-search">
            <i className="bi bi-search" aria-hidden="true"></i>
            <span className="visually-hidden">Search the food menu</span>
            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder="Search the menu"
            />
        </label>
    );
}

export default FoodSearch;

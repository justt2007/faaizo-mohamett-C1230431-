import FoodCard from "./FoodCard";

function FoodList({ items, addToCart }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
      {items.map((item) => (
        <FoodCard
          key={item.id}
          item={item}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default FoodList;
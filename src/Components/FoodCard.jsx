function FoodCard({ item, addToCart }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover"
        />

        {item.popular && (
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Popular
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between">
          <h2 className="font-bold">{item.name}</h2>
          <span className="text-green-600 font-bold">
            ${item.price}
          </span>
        </div>

        <p className="text-sm text-gray-500 mt-2">
          {item.desc}
        </p>

        <div className="flex justify-between items-center mt-4">
          <span className="text-sm">
            ⭐ {item.rating}
          </span>

          <button
            onClick={() => addToCart(item)}
            className="bg-slate-900 text-white px-5 py-2 rounded-full"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
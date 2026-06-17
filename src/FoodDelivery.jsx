import { useState } from "react";
import Header from "./Components/Header";
import FoodList from "./Components/FoodList";
import items from "./data/foodData";

export default function FoodDelivery() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => {
      const existingItem = prev.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
              }
            : cartItem
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleCheckout = () => {
    alert(
      `Order placed successfully!\nTotal: $${totalPrice.toFixed(
        2
      )}`
    );

    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <Header />

      <FoodList
        items={items}
        addToCart={addToCart}
      />

      {/* Cart */}
      <div className="max-w-5xl mx-auto mt-10 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-4">
          Cart ({totalItems})
        </h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">
            No items added yet.
          </p>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-4"
              >
                <div>
                  <h3 className="font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    ${item.price}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span className="font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between mt-6 text-xl font-bold">
              <span>Total:</span>
              <span>
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full mt-5 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700"
            >
              Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
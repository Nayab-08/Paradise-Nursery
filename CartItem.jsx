
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "./CartSlice";

function CartItem() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.cart || []);

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <nav className="navbar">
        <h2>Paradise Nursery</h2>

        <div className="nav-links">
          <a href="index.html">Home</a>
          <a href="plants.html">Plants</a>
          <a href="cart.html">🛒 Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</a>
        </div>
      </nav>

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Explore our beautiful houseplants.</p>
          <a href="plants.html">
            <button>Continue Shopping</button>
          </a>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  width="120"
                />

                <div className="cart-details">
                  <h3>{item.name}</h3>

                  <p>Unit Price: Rs. {item.price}</p>

                  <p>
                    Total: Rs. {item.price * item.quantity}
                  </p>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.id))
                      }
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increaseQuantity(item.id))
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total Amount: Rs. {totalAmount}</h2>

            <button
              onClick={() => alert("Checkout Coming Soon!")}
            >
              Checkout
            </button>

            <a href="plants.html">
              <button>Continue Shopping</button>
            </a>
          </div>
        </>
      )}
    </div>
  );
}

export default CartItem;

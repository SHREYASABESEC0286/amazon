import React from "react";
import "./CheckoutProduct.css";
import { useStateValue } from "../context/StateProvider";

function CheckoutProduct({ id, image, title, price, rating, quantity, hideButton }) {
  const [{ basket }, dispatch] = useStateValue();

  const removeFromBasket = () => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id,
    });
  };

  const updateQuantity = (newQuantity) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      id: id,
      quantity: newQuantity,
    });
  };

  return (
    <div className="checkoutProduct">
      <img className="checkoutProduct__image" src={image} alt="" />

      <div className="checkoutProduct__info">
        <div className="checkoutProduct__top">
          <p className="checkoutProduct__title">{title}</p>
          <p className="checkoutProduct__price">
            <small>$</small>
            <strong>{price}</strong>
          </p>
        </div>
        
        <p className="checkoutProduct__stock">In Stock</p>
        <p className="checkoutProduct__delivery">Eligible for FREE Shipping</p>

        <div className="checkoutProduct__rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <p key={i}>⭐</p>
            ))}
        </div>
        
        {!hideButton && (
          <div className="checkoutProduct__actions">
            <select value={quantity} onChange={(e) => updateQuantity(parseInt(e.target.value))}>
              {[...Array(10).keys()].map((num) => (
                <option key={num + 1} value={num + 1}>
                  Qty: {num + 1}
                </option>
              ))}
            </select>
            <span className="checkoutProduct__divider">|</span>
            <button onClick={removeFromBasket}>Delete</button>
            <span className="checkoutProduct__divider">|</span>
            <button>Save for later</button>
            <span className="checkoutProduct__divider">|</span>
            <button>Compare with similar items</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckoutProduct;

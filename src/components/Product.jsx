import React from "react";
import "./Product.css";
import { useStateValue } from "../context/StateProvider";

function Product({ id, title, image, price, rating }) {
  const [{ basket }, dispatch] = useStateValue();

  // Find if the item is already in the basket
  const basketItem = basket.find((item) => item.id === id);
  const quantity = basketItem ? basketItem.quantity : 0;

  const addToBasket = () => {
    dispatch({
      type: "ADD_TO_BASKET",
      item: {
        id: id,
        title: title,
        image: image,
        price: price,
        rating: rating,
        quantity: 1,
      },
    });
  };

  const updateQuantity = (newQuantity) => {
    if (newQuantity === 0) {
      dispatch({
        type: "REMOVE_FROM_BASKET",
        id: id,
      });
    } else {
      dispatch({
        type: "UPDATE_QUANTITY",
        id: id,
        quantity: newQuantity,
      });
    }
  };

  return (
    <div className="product">
      <div className="product__info">
        <p className="product__title">{title}</p>
        <div className="product__rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <p key={i}>⭐</p>
            ))}
        </div>
        <p className="product__price">
          <small>$</small>
          <strong>{price}</strong>
        </p>
        <p className="product__delivery">FREE Delivery</p>
        <p className="product__stock">In Stock</p>
      </div>

      <img src={image} alt="" />

      <div className="product__actions">
        {quantity === 0 ? (
          <button className="product__addButton" onClick={addToBasket}>
            Add to Basket
          </button>
        ) : (
          <div className="product__quantitySelector">
            <button onClick={() => updateQuantity(quantity - 1)}>-</button>
            <span>{quantity}</span>
            <button onClick={() => updateQuantity(quantity + 1)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Product;

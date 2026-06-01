import React from "react";
import "./Checkout.css";
import Subtotal from "./Subtotal";
import { useStateValue } from "../context/StateProvider";
import CheckoutProduct from "./CheckoutProduct";
import { Link } from "react-router-dom";

function Checkout() {
  const [{ basket }, dispatch] = useStateValue();

  return (
    <div className="checkout">
      <div className="checkout__left">
        <img
          className="checkout__ad"
          src="https://images-na.ssl-images-amazon.com/images/G/02/UK_CCMP/TM/OCC_Amazon1._CB423492668_.jpg"
          alt="Advertisement"
        />

        <div className="checkout__itemsContainer">
          {basket?.length === 0 ? (
            <div className="checkout__empty">
              <h2>Your Amazon Cart is empty.</h2>
              <p>
                Your shopping cart lives to serve. Give it purpose — fill it with
                groceries, clothing, household supplies, electronics and more.
                Continue shopping on the <Link to="/">Amazon.com homepage</Link>.
              </p>
            </div>
          ) : (
            <div>
              <h2 className="checkout__title">Shopping Cart</h2>
              <div className="checkout__priceHeader">
                <p>Price</p>
              </div>
              {basket.map((item) => (
                <CheckoutProduct
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  image={item.image}
                  price={item.price}
                  rating={item.rating}
                  quantity={item.quantity}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {basket?.length > 0 && (
        <div className="checkout__right">
          <Subtotal />
        </div>
      )}
    </div>
  );
}

export default Checkout;

import React from "react";
import "./Subtotal.css";
import { useStateValue } from "../context/StateProvider";
import { getBasketTotal, getBasketCount } from "../context/reducer";

function Subtotal() {
  const [{ basket }, dispatch] = useStateValue();

  return (
    <div className="subtotal">
      <p>
        Subtotal ({getBasketCount(basket)} items): <strong>${getBasketTotal(basket).toFixed(2)}</strong>
      </p>
      <small className="subtotal__gift">
        <input type="checkbox" /> This order contains a gift
      </small>

      <button>Proceed to Checkout</button>
    </div>
  );
}

export default Subtotal;

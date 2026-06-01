import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import { useStateValue } from "../context/StateProvider";
import { getBasketCount } from "../context/reducer";

function Header() {
  const [{ basket }, dispatch] = useStateValue();

  return (
    <header className="header">
      {/* Top Nav */}
      <div className="header__main">
        <Link to="/" className="header__logo">
          amazon
        </Link>

        <div className="header__search">
          <select className="header__searchCategory">
            <option>All</option>
          </select>
          <input className="header__searchInput" type="text" placeholder="Search Amazon" />
          <div className="header__searchIconContainer">
            <span className="header__searchIcon">🔍</span>
          </div>
        </div>

        <nav className="header__nav">
          <div className="header__option">
            <span className="header__optionLineOne">Hello, sign in</span>
            <span className="header__optionLineTwo">Account & Lists</span>
          </div>

          <div className="header__option">
            <span className="header__optionLineOne">Returns</span>
            <span className="header__optionLineTwo">& Orders</span>
          </div>

          <Link to="/checkout" className="header__optionBasket">
            <div className="header__basketIcon">
              <span className="header__basketCount">{getBasketCount(basket)}</span>
              <span>🛒</span>
            </div>
            <span className="header__optionLineTwo">Cart</span>
          </Link>
        </nav>
      </div>

      {/* Sub Nav */}
      <div className="header__sub">
        <ul>
          <li>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', color: 'inherit' }}>
              <strong>☰ All</strong>
            </Link>
          </li>
          <li>Today's Deals</li>
          <li>Customer Service</li>
          <li>Registry</li>
          <li>Gift Cards</li>
          <li>Sell</li>
        </ul>
      </div>
    </header>
  );
}

export default Header;

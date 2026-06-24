export const initialState = {
  basket: [],
  searchTerm: "",
};

// Selector
export const getBasketTotal = (basket) =>
  basket?.reduce((amount, item) => (item.price * item.quantity) + amount, 0);

export const getBasketCount = (basket) =>
  basket?.reduce((count, item) => item.quantity + count, 0);

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_BASKET":
      // Check if item already exists in basket
      const index = state.basket.findIndex(
        (basketItem) => basketItem.id === action.item.id
      );
      let newBasket = [...state.basket];

      if (index >= 0) {
        // Item exists, increase quantity
        newBasket[index].quantity += action.item.quantity;
      } else {
        // Item does not exist, add it
        newBasket.push(action.item);
      }

      return {
        ...state,
        basket: newBasket,
      };

    case "REMOVE_FROM_BASKET":
      const removeIndex = state.basket.findIndex(
        (basketItem) => basketItem.id === action.id
      );
      let updatedBasket = [...state.basket];

      if (removeIndex >= 0) {
        updatedBasket.splice(removeIndex, 1);
      }

      return {
        ...state,
        basket: updatedBasket,
      };

    case "UPDATE_QUANTITY":
      const updateIndex = state.basket.findIndex(
        (basketItem) => basketItem.id === action.id
      );
      let qBasket = [...state.basket];

      if (updateIndex >= 0) {
        qBasket[updateIndex].quantity = action.quantity;
      }

      return {
        ...state,
        basket: qBasket,
      };

    default:
      return state;
  }
};

export default reducer;

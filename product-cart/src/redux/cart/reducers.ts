import {
  ADD_TO_CART,
  CLEAR_CART,
  REMOVE_FROM_CART,
  UPDATE_CART_ITEM,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
} from "./actionTypes";
import type { CartItem, Product } from "../../types";

const reducer = (
  state = [] as CartItem[],
  action: { type: string; payload?: Product | string },
) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const productToAdd = action.payload as Product;
      const existingCartItem = state.find(
        (item) => item.product.id === productToAdd.id,
      );

      if (existingCartItem) {
        return state.map((item) =>
          item.product.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...state, { product: productToAdd, quantity: 1 }];
      }
    }
    case REMOVE_FROM_CART: {
      const productIdToRemove = action.payload as string;
      return state.filter((item) => item.product.id !== productIdToRemove);
    }
    case UPDATE_CART_ITEM: {
      const updatedProduct = action.payload as Product;
      return state.map((item) =>
        item.product.id === updatedProduct.id
          ? { ...item, product: updatedProduct }
          : item,
      );
    }

    case INCREASE_QUANTITY: {
      const productIdToIncrease = action.payload as string;
      return state.map((item) =>
        item.product.id === productIdToIncrease
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    }

    case DECREASE_QUANTITY: {
      const productIdToDecrease = action.payload as string;
      return state
        .map((item) =>
          item.product.id === productIdToDecrease
            ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
            : item,
        )
        .filter((item) => item.quantity > 0);
    }
    case CLEAR_CART:
      return [];
    default:
      return state;
  }
};

export default reducer;

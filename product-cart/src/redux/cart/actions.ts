import {
  ADD_TO_CART,
  CLEAR_CART,
  REMOVE_FROM_CART,
  UPDATE_CART_ITEM,
} from "./actionTypes";

import type { Product } from "../../types";

export const addToCart = (product: Product) => ({
  type: ADD_TO_CART,
  payload: product,
});

export const removeFromCart = (productId: string) => ({
  type: REMOVE_FROM_CART,
  payload: productId,
});

export const updateCartItem = (product: Product) => ({
  type: UPDATE_CART_ITEM,
  payload: product,
});

export const increaseQuantity = (productId: string) => ({
  type: "INCREASE_QUANTITY",
  payload: productId,
});

export const decreaseQuantity = (productId: string) => ({
  type: "DECREASE_QUANTITY",
  payload: productId,
});

export const clearCart = () => ({
  type: CLEAR_CART,
});

import type { Product } from "../../types";
import { ADD_PRODUCT, DELETE_PRODUCT, UPDATE_PRODUCT } from "./actionTypes";

export const addProduct = (product: Product) => ({
  type: ADD_PRODUCT,
  payload: product,
});

export const deleteProduct = (productId: string) => ({
  type: DELETE_PRODUCT,
  payload: productId,
});

export const updateProduct = (product: Product) => ({
  type: UPDATE_PRODUCT,
  payload: product,
});

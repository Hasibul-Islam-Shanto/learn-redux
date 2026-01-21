import type { Product } from "../../types";
import { ADD_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT } from "./actionTypes";

const reducer = (
  state = [] as Product[],
  action: { type: string; payload?: Product | string },
) => {
  switch (action.type) {
    case ADD_PRODUCT:
      return [...state, action.payload as Product];
    case UPDATE_PRODUCT:
      return state.map((product) =>
        product.id === (action.payload as Product).id
          ? (action.payload as Product)
          : product,
      );
    case DELETE_PRODUCT:
      return state.filter((product) => product.id !== action.payload);
    default:
      return state;
  }
};

export default reducer;

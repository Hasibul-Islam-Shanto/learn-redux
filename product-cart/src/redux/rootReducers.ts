import { combineReducers } from "redux";
import productReducer from "./product/reducers";
import cartReducer from "./cart/reducers";

const rootReducer = combineReducers({
  products: productReducer,
  carts: cartReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;

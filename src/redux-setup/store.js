import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import cartReducer from "./reducers/cart";
const persistConfig = {
  key: "vietpro",
  storage,
};
const persistedCartReducer = persistReducer(persistConfig, cartReducer);
export const store = configureStore({
  reducer: {
    cart: persistedCartReducer,
  },
});
export const persistor = persistStore(store);

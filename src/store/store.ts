import { combineReducers, configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productsSlice";
import cartReducer from "../features/cartSlice";
import wishlistReducer from "../features/wishlistSlice";
import orderReducer from "../features/orderSlice";
import addressReducer from "../features/addressSlice";
import { listenerMiddleware } from "./listenerMiddleware";
import toastReducer from "../features/toastSlice";
import { productsApi } from "../features/productsApi";

const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
  wishlist: wishlistReducer,
  toast: toastReducer,
  order: orderReducer,
  address: addressReducer,
  [productsApi.reducerPath]: productsApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const savedOrder = JSON.parse(localStorage.getItem("order") || "null");
const savedAddress = JSON.parse(localStorage.getItem("address") || "null");

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: {
    order: {
      currentOrder: savedOrder?.currentOrder ?? null,
      orders: savedOrder?.orders ?? [],
    },
    address: {
      items: savedAddress?.items ?? [],
      selectedAddressId: savedAddress?.selectedAddressId ?? null,
    },
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware).concat(productsApi.middleware),
});

export type AppDispatch = typeof store.dispatch;
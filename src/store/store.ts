import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice";
import wishlistReducer from "../features/wishlistSlice";
import orderReducer from "../features/orderSlice";

const savedOrder = JSON.parse(
  localStorage.getItem("order") || "null"
);

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    order: orderReducer,
  },
  preloadedState: {
    order: {
      currentOrder: savedOrder?.currentOrder ?? null,
      orders: savedOrder?.orders ?? [],
    },
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem("cart", JSON.stringify(state.cart.items));

  localStorage.setItem(
    "wishlist",
    JSON.stringify(state.wishlist.items)
  );

  localStorage.setItem("order", JSON.stringify(state.order));
});
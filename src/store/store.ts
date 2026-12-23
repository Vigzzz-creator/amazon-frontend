import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice";
import wishlistReducer from "../features/wishlistSlice";
import orderReducer from "../features/orderSlice";
import addressReducer from "../features/addressSlice";

const savedOrder = JSON.parse(
  localStorage.getItem("order") || "null"
);

const savedAddress = JSON.parse(
  localStorage.getItem("address") || "null"
);

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    order: orderReducer,
    address: addressReducer,
  },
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

  localStorage.setItem(
  "address",
  JSON.stringify(state.address)
);
});
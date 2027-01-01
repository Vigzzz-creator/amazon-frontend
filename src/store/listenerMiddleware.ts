import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import type { RootState } from "./store";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../features/cartSlice";
import {
  addAddress,
  selectAddress,
  setDefaultAddress,
  deleteAddress,
  updateAddress,
} from "../features/addressSlice";
// Note: import your exact wishlist action names here
import { addToWishlist,removeFromWishlist } from "../features/wishlistSlice";
import { placeOrder, clearCurrentOrder } from "../features/orderSlice";
import { showToast,hideToast } from "../features/toastSlice";

export const listenerMiddleware = createListenerMiddleware();

const startAppListening = listenerMiddleware.startListening.withTypes<RootState>();

// 1. Sync Cart only when cart actions fire
startAppListening({
  matcher: isAnyOf(
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  ),
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState();
    localStorage.setItem("cart", JSON.stringify(state.cart.items));
  },
});

// 2. Sync Address only when address actions fire
startAppListening({
  matcher: isAnyOf(
    addAddress,
    selectAddress,
    setDefaultAddress,
    deleteAddress,
    updateAddress
  ),
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState();
    localStorage.setItem("address", JSON.stringify(state.address));
  },
});

// 3. Sync Orders only when an order is placed
startAppListening({
  actionCreator: placeOrder,
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState();
    localStorage.setItem("order", JSON.stringify(state.order));
  },
});

// 4. Sync Wishlist only when wishlist actions fire
// (Add your add/toggle wishlist action inside isAnyOf(...) too)
startAppListening({
  matcher: isAnyOf(addToWishlist, removeFromWishlist),
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState();
    localStorage.setItem("wishlist", JSON.stringify(state.wishlist.items));
  },
});

startAppListening({
  matcher: isAnyOf(placeOrder, clearCurrentOrder),
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState();
    localStorage.setItem("order", JSON.stringify(state.order));
  },
});

startAppListening({
  actionCreator: addToCart,
  effect: (action, listenerApi) => {
    listenerApi.dispatch(
      showToast({
        message: `Added "${action.payload.product.name}" to Cart`,
        type: "success",
      })
    );
  },
});

// Toast: Added to Wishlist
startAppListening({
  actionCreator: addToWishlist,
  effect: (action, listenerApi) => {
    listenerApi.dispatch(
      showToast({
        message: `Saved "${action.payload.name}" to Wishlist`,
        type: "info",
      })
    );
  },
});

// Toast: Removed from Wishlist
startAppListening({
  actionCreator: removeFromWishlist,
  effect: (_action, listenerApi) => {
    listenerApi.dispatch(
      showToast({
        message: "Removed from Wishlist",
        type: "info",
      })
    );
  },
});

// Auto-dismiss toast after 2.5 seconds (cancels previous timer if a new toast arrives)
startAppListening({
  actionCreator: showToast,
  effect: async (_action, listenerApi) => {
    listenerApi.cancelActiveListeners();
    await listenerApi.delay(2500);
    listenerApi.dispatch(hideToast());
  },
});
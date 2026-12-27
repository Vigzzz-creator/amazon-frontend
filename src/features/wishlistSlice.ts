
import {createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/types";
import type {RootState} from "../store/store";

type WishlistState = {
  items: Product[];
};

const initialState: WishlistState = {
  items: JSON.parse(localStorage.getItem("wishlist") || "[]"),
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlist: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (!existingItem) {
        state.items.push(action.payload);
      }
    },

    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const { addToWishlist, removeFromWishlist } =
  wishlistSlice.actions;

export default wishlistSlice.reducer;

export const selectWishlistItems = (state: RootState) => state.wishlist.items;

export const selectWishlistCount = createSelector(
  selectWishlistItems,
  (wishlistItems) => wishlistItems.length
);

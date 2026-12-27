import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import type { Product } from "../types/types";
import type { RootState } from "../store/store";
import { products } from "../data/products";

// 1. Create the adapter (defaults to using `item.id` as the key)
const productsAdapter = createEntityAdapter<Product>();

// 2. Initialize state with your static products loaded into { ids, entities }
const initialState = productsAdapter.setAll(
  productsAdapter.getInitialState(),
  products
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // Ready for future dynamic updates (e.g., updating stock after checkout)
    productUpdated: productsAdapter.updateOne,
  },
});

export const { productUpdated } = productsSlice.actions;
export default productsSlice.reducer;

// 3. Export the prebuilt normalized selectors
export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
  selectIds: selectProductIds,
  selectTotal: selectTotalProducts,
} = productsAdapter.getSelectors((state: RootState) => state.products);
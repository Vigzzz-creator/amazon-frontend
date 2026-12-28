import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { RootState } from "../store/store";

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface PaymentDetails {
  method: "UPI" | "Card" | "COD" | "Net Banking";
  status: "Paid" | "Pending" | "Failed";
  transactionId: string | null;
}

export interface Order {
  orderId: string;
  items: OrderItem[];
  shipping: ShippingDetails;
  total: number;
  payment: PaymentDetails;
}

interface OrderState {
  currentOrder: Order | null;
  orders: Order[];
}

const initialState: OrderState = {
  currentOrder: null,
  orders: [],
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    placeOrder: (state, action: PayloadAction<Order>) => {
      state.currentOrder = action.payload;
      state.orders.unshift(action.payload);
    },
    clearCurrentOrder: (state) => {
  state.currentOrder = null;
  },
  },
});

export const { placeOrder, clearCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;

// Base input selectors
export const selectCurrentOrder = (state: RootState) =>
  state.order.currentOrder;

export const selectOrders = (state: RootState) => state.order.orders;

// Memoized selectors
export const selectOrdersCount = createSelector(
  [selectOrders],
  (orders) => orders.length
);

export const selectHasOrders = createSelector(
  [selectOrders],
  (orders) => orders.length > 0
);

export const selectTotalSpent = createSelector(
  [selectOrders],
  (orders) => orders.reduce((sum, order) => sum + order.total, 0)
);
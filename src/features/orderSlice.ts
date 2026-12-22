import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface ShippingDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

interface Order {
  orderId: string;
  items: OrderItem[];
  shipping: ShippingDetails;
  total: number;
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
  },
});

export const { placeOrder } = orderSlice.actions;
export default orderSlice.reducer;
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

interface PaymentDetails {
  method: "UPI" | "Card" | "COD" | "Net Banking";
  status: "Paid" | "Pending" | "Failed";
  transactionId: string | null;
}

interface Order {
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
  },
});

export const { placeOrder } = orderSlice.actions;
export default orderSlice.reducer;
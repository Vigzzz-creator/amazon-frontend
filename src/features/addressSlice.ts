
import { createSelector,createSlice, } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store/store";

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  isDefault: boolean;
}

interface AddressState {
  items: Address[];
  selectedAddressId: string | null;
}

const initialState: AddressState = {
  items: [],
  selectedAddressId: null,
};

const addressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {
    addAddress: (state, action: PayloadAction<Address>) => {
      const newAddress = action.payload;

      if (state.items.length === 0) {
        newAddress.isDefault = true;
      }

      state.items.push(newAddress);

      if (!state.selectedAddressId) {
        state.selectedAddressId = newAddress.id;
      }
    },

    selectAddress: (state, action: PayloadAction<string>) => {
      state.selectedAddressId = action.payload;
    },

    setDefaultAddress: (state, action: PayloadAction<string>) => {
      state.items.forEach((item) => {
        item.isDefault = item.id === action.payload;
      });

      state.selectedAddressId = action.payload;
    },

    deleteAddress: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);

      if (state.selectedAddressId === action.payload) {
        state.selectedAddressId =
          state.items.find((item) => item.isDefault)?.id ??
          state.items[0]?.id ??
          null;
      }

      if (
        state.items.length > 0 &&
        !state.items.some((item) => item.isDefault)
      ) {
        state.items[0].isDefault = true;
      }
    },

    updateAddress: (state, action: PayloadAction<Address>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...action.payload,
        };
      }
    },
  },
});

export const {
  addAddress,
  selectAddress,
  setDefaultAddress,
  deleteAddress,
  updateAddress,
} = addressSlice.actions;

export default addressSlice.reducer;

export const selectAddressItems = (state: RootState) => state.address.items;
export const selectSelectedAddressId = (state: RootState) => state.address.selectedAddressId;
export const selectSelectedAddress = createSelector(
  [selectAddressItems, selectSelectedAddressId],
  (items, selectedAddressId) =>
    items.find((item) => item.id === selectedAddressId) ?? null,
);

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  age: 0,
  address: "",
  phone: "",
  nationality: "",
  createdAt: "",
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    createCustomer: {
      prepare(name, age, address, phone, nationality) {
        return { payload: { name, age, address, phone, nationality } };
      },
      reducer(state, action) {
        state.name = action.payload.name;
        state.age = action.payload.age;
        state.address = action.payload.address;
        state.phone = action.payload.phone;
        state.nationality = action.payload.nationality;
        state.createdAt = new Date().toISOString();
      },
    },
    updateAddress(state, action) {
      state.address = action.payload;
    },
  },
});

console.log(customerSlice);
export const { createCustomer, updateAddress } = customerSlice.actions;
//console.log(updateAddress("Car"));
export default customerSlice.reducer;

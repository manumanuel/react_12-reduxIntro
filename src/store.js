import { configureStore } from "@reduxjs/toolkit";
import bankReducer from "./features/accounts/accountSlice";
import customerReducer from "./features/customers/customerSlice";

const store = configureStore({
  reducer: {
    account: bankReducer,
    customer: customerReducer,
  },
});

export default store;

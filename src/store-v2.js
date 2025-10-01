import { applyMiddleware, combineReducers, createStore } from "redux";
import bankReducer from "./features/accounts/accountSlice";
import customerReducer from "./features/customers/customerSlice";
import { thunk } from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";

//const store = createStore(customerReducer); //single reducer
const rootReducer = combineReducers({
  account: bankReducer,
  customer: customerReducer,
});
const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk))
); //multiple reducer

export default store;

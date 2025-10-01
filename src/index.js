import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import store from "./store";
import { Provider } from "react-redux";
/*
store.dispatch({ type: "account/deposit", payload: 1000 });
console.log(store.getState());

store.dispatch({
  type: "customer/createCustomer",
  payload: {
    name: "Manu Manuel",
    age: 30,
    address: "vadakkedath H",
    phone: "9447578510",
    nationality: "Indian",
  },
});
console.log(store.getState());
*/
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

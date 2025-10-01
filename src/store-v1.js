import { combineReducers, createStore } from "redux";

const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};

const initialStateCustomer = {
  name: "",
  age: 0,
  address: "",
  phone: "",
  nationality: "",
  createdAt: "",
};

function bankReducer(state = initialStateAccount, action) {
  switch (action.type) {
    case "account/deposit":
      return { ...state, balance: state.balance + action.payload };
    case "account/withdraw":
      return { ...state, balance: state.balance - action.payload };
    case "account/takeLoan":
      if (state.loan > 0) return state;
      return {
        ...state,
        loan: state.loan + action.payload.amount,
        loanPurpose: action.payload.purpose,
        balance: state.balance + action.payload.amount,
      };
    case "account/payLoan":
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
        balance: state.balance - state.loan,
      };
    default:
      return state;
  }
}

function customerReducer(state = initialStateCustomer, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        name: action.payload.name,
        age: action.payload.age,
        address: action.payload.address,
        phone: action.payload.phone,
        nationality: action.payload.nationality,
        createdAt: new Date().toISOString(),
      };
    case "customer/updateAddress":
      return { ...state, address: action.payload.address };
    default:
      return state;
  }
}

//const store = createStore(customerReducer); //single reducer
const rootReducer = combineReducers({
  account: bankReducer,
  customer: customerReducer,
});
const store = createStore(rootReducer); //multiple reducer
/*
store.dispatch({ type: "account/deposit", payload: 1000 });
console.log(store.getState());
store.dispatch({ type: "account/withdraw", payload: 500 });
console.log(store.getState());
store.dispatch({
  type: "account/takeLoan",
  payload: { amount: 10000, purpose: "Car" },
});
console.log(store.getState());
store.dispatch({ type: "account/payLoan" });
console.log(store.getState());
*/

//Define action creators
function deposit(amount) {
  return { type: "account/deposit", payload: amount };
}
store.dispatch(deposit(5000));
console.log(store.getState());

function withdraw(amount) {
  return { type: "account/withdraw", payload: amount };
}
store.dispatch(withdraw(2000));
console.log(store.getState());
function takeLoan(amount, purpose) {
  return { type: "account/takeLoan", payload: { amount, purpose } };
}
store.dispatch(takeLoan(15000, "Bike"));
console.log(store.getState());

function payLoan() {
  return { type: "account/payLoan" };
}
store.dispatch(payLoan());
console.log(store.getState());

function createCustomer(name, age, address, phone, nationality) {
  return {
    type: "customer/createCustomer",
    payload: { name, age, address, phone, nationality },
  };
}
store.dispatch(
  createCustomer("John Doe", 30, "123 Main St", "555-1234", "American")
);
console.log(store.getState());

function updateAddress(address) {
  return { type: "customer/updateAddress", payload: { address } };
}
store.dispatch(updateAddress("456 Elm St"));
console.log(store.getState());

store.dispatch(deposit(1000));
console.log(store.getState());

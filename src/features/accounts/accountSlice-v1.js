/* Implemented without Redux Toolkit ie only by using action creators */

const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  isLoading: false,
};

export default function bankReducer(state = initialStateAccount, action) {
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        isLoading: false,
        balance: state.balance + action.payload,
      };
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
    case "account/convertingCurrency":
      return { ...state, isLoading: true };
    default:
      return state;
  }
}

export function deposit(amount, currency) {
  if (currency === "USD") {
    return { type: "account/deposit", payload: amount };
  } else {
    return async function (dispatch, getState) {
      dispatch({ type: "account/convertingCurrency" }); // optimistic update
      const res = await fetch(
        `https://api.frankfurter.app/latest?from=${currency}&to=USD`
      ).then((res) => res.json());
      const rate = res.rates.USD;
      const converted = amount * rate;
      dispatch({ type: "account/deposit", payload: converted });
    };
  }
}

export function withdraw(amount) {
  return { type: "account/withdraw", payload: amount };
}

export function takeLoan(amount, purpose) {
  return { type: "account/takeLoan", payload: { amount, purpose } };
}

export function payLoan() {
  return { type: "account/payLoan" };
}

/*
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

*/

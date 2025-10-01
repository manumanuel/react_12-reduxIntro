import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  isLoading: false,
};

const accountSlice = createSlice({
  name: "account",
  initialState,
  //avoiding switch case & returning new state in reducer object
  reducers: {
    deposit(state, action) {
      state.isLoading = false;
      state.balance += action.payload; //directly mutating
    },
    withdraw(state, action) {
      state.balance -= action.payload;
    },

    takeLoan: {
      prepare(amount, purpose) {
        return { payload: { amount, purpose } };
      },

      reducer(state, action) {
        if (state.loan > 0) return;
        state.loan += action.payload.amount;
        state.loanPurpose = action.payload.purpose;
        state.balance += action.payload.amount;
      },
    },

    payLoan(state) {
      state.balance -= state.loan;
      state.loan = 0;
      state.loanPurpose = "";
    },

    convertingCurrency(state) {
      state.isLoading = true;
    },
  },
});

console.log(accountSlice);
export const { withdraw, takeLoan, payLoan } = accountSlice.actions;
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
//console.log(takeLoan(1000, "Car"));
export default accountSlice.reducer;
//action creators are generated for each case reducer function

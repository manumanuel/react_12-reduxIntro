# using Redux

- install redux -> npm i redux
- define initial state [just like useReduer]
- define reducer function [almost like useReducer, but here we pass initial state as default parameter in state]
- create central store [not in useReducer]
- using that call dispath fuction [like in useReducer]

# Middleware in redux

- Redux middleware is a function that sits between **dispatching an action** and **the moment it reaches the reducer**. It can,

1. intercept action & modify them
2. run async code like API calls, logging
3. dispatch new actions
   - can implement action creators

## tools used for Redux

-1. Redux dev tools -chrome extension
-2. npm i redux-devtools-extension - wrap the applyMiddleware in composeDevTools function as shown below, - const store = createStore(
rootReducer,
composeWithDevTools(applyMiddleware(thunk))
);

### Redux Legacy setup

- has **createStore**, **combineReducers** and **redux-devtools-extensions**
- this can now replace with RTK with **configureStore**

# React Tool Kit - RTK

- instead of creating the store -> middleware -> extensions, we can use RTK, it will automatically add all of these together.

- to install RTK
  npm i @reduxjs/toolkit
- by wrapping the store details in configureStore we can avoid the different config
  const store = configureStore({
  reducer: {
  account: bankReducer,
  customer: customerReducer,
  },
  });

- in slice for store,
- import createSlice from rtk
  - import { createSlice } from "@reduxjs/toolkit";
- by using this createSlice we can avoid/ignore the coding for

1. action creators [createSlice automatically create it, but it will take a single argument as payload]
2. writing reducers become easier as it not need the switch statement - this also handled automatically
3. can mutate state in reducers [immer library helps for converting this to immutable]

- define createSlice function with an object with following parameters
  name, initialState, reducers {}

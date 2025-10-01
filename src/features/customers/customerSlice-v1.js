const initialStateCustomer = {
  name: "",
  age: 0,
  address: "",
  phone: "",
  nationality: "",
  createdAt: "",
};

export default function customerReducer(state = initialStateCustomer, action) {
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
export function createCustomer(name, age, address, phone, nationality) {
  return {
    type: "customer/createCustomer",
    payload: { name, age, address, phone, nationality },
  };
}

export function updateAddress(address) {
  return { type: "customer/updateAddress", payload: { address } };
}

/*
//Define action creators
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
*/

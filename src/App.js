import CreateCustomer from "./features/customers/CreateCustomer";
import Customer from "./features/customers/Customer";
import AccountOperations from "./features/accounts/AccountOperations";
import BalanceDisplay from "./features/accounts/BalanceDisplay";
import { useSelector } from "react-redux";

function App() {
  const customerDetails = useSelector((state) => state.customer);
  //console.log(customerDetails);
  return (
    <div>
      <h1>🏦 The React-Redux Bank ⚛️</h1>
      {customerDetails.name.length === 0 ? (
        <CreateCustomer />
      ) : (
        <>
          <Customer />
          <AccountOperations />
          <BalanceDisplay />
        </>
      )}
    </div>
  );
}

export default App;

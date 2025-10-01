import { useState } from "react";
import { useDispatch } from "react-redux";
import { createCustomer } from "./customerSlice";

function Customer() {
  const [name, setName] = useState("");
  const [nationality, setNationality] = useState("");
  const dispatch = useDispatch(createCustomer);

  function handleClick() {
    dispatch(createCustomer(name, 30, nationality));
  }

  return (
    <div>
      <h2>Create new customer</h2>
      <div className="inputs">
        <div>
          <label>Customer full name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label>Nationality</label>
          <input
            value={nationality}
            onChange={(e) => setNationality(e.target.value)}
          />
        </div>
        <button onClick={handleClick}>Create new customer</button>
      </div>
    </div>
  );
}

export default Customer;

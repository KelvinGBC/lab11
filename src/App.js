import React from "react";
import PersonList from "./PersonList";
import PersonListFetch from "./PersonListFetch";

function App() {
  return (
    <div className="container">
      <h2 className="mt-3">Lab 11 – Axios & Fetch Example</h2>
      <PersonList />
      <hr />
      <PersonListFetch />
    </div>
  );
}

export default App;

import React from "react";
import { Log } from "./log"; 

function App() {
  const handleClick = async () => {
    const logID = await Log("info", "handler", "Button clicked in frontend app");
    console.log("Log created with ID:", logID);
  };

  return (
    <div>
      <h1>Frontend Logging Test</h1>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default App;

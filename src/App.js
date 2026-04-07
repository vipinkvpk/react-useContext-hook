import React from "react";
// import "./style.css";

// export default function App() {
//   return (
//     <div>
//       <h1>Hello StackBlitz!</h1>
//       <p>Start editing to see some magic happen :)</p>
//     </div>
//   );
// }


import { CounterProvider } from "./context/CounterContext"
import CounterDisplay from "./components/CounterDisplay"
import CounterButtons from "./components/CounterButtons"

function App() {
  return (
    <CounterProvider>
      <h1>Context Counter</h1>
      <CounterDisplay />
      <CounterButtons />
    </CounterProvider>
  )
}

export default App
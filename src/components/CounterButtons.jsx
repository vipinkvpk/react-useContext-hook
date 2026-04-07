import React from "react";
import { useContext } from "react"
import { CounterContext } from "../context/CounterContext"

function CounterButtons() {
  const { increment, decrement } = useContext(CounterContext)

  return (
    <div>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  )
}

export default CounterButtons
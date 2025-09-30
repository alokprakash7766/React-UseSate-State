import { useState } from "react";
import "./Counter.css";
function Counter() {
  let [count, setCount] = useState(0);
  let inCount = () => {
    setCount(count + 1);
    console.log(count);
  };
  return (
    <div className="counterBox">
      <h1>React State Use</h1>
      <h2>Count = {count}</h2>
      <button onClick={inCount}>Click to Count Increase</button>
    </div>
  );
}

export default Counter;

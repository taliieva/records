import React, { useEffect, useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("useEffect cagiirldi");
  }, []);

  const decreaseCount = () => {
    setCount(count - 1);
  };

  const increaseCount = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <button> -10 </button>
      <button onClick={decreaseCount}>-</button>
      <span>{count}</span>
      <button onClick={increaseCount}>+</button>
      <button> +10 </button>
      <button>Reset</button>
    </div>
  );
};

export default Counter;

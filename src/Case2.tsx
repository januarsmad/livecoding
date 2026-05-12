import { useState } from 'react';

export default function Case2() {
  const [count, setCount] = useState(0);

  const handleAsyncIncrement = () => {
    // Handle count increment after 1sec
    setCount(count + 1);
  };

  return (
    <div>
      <p>{count}</p>
      <button onClick={handleAsyncIncrement}>Increment After 1s</button>
    </div>
  );
}

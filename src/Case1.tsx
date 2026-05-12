import React, { useState } from 'react';

type ChildProps = {
  onClick: () => void;
};

const Child: React.FC<ChildProps> = ({ onClick }) => {
  console.log('Child rerendered');
  return <button onClick={onClick}>Click me</button>;
};

export default function Case1() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log('clicked');
  };

  const handleClickIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>{count}</p>
      <button onClick={handleClickIncrement}>Increment</button>
      <Child onClick={handleClick} />
    </div>
  );
}

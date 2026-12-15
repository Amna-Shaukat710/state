
import { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);

  function Increment() {
    setCount(prev => prev + 1);
  }

  function Decrement() {
    setCount(prev => prev - 1);
  }

  return (
    <div className="flex flex-col items-center justify-center mt-10">

      <h1 className="text-4xl font-bold mb-6">
        Count: {count}
      </h1>

      <div className="flex gap-4">

        <button
          onClick={Increment}
          className="bg-lime-500 text-black px-6 py-2 rounded-lg cursor-pointer"
        >
          Increment +
        </button>

        <button
          onClick={Decrement}
          className="bg-red-500 text-white px-6 py-2 rounded-lg cursor-pointer"
        >
          Decrement -
        </button>

      </div>
    </div>
  );
};

export default App;

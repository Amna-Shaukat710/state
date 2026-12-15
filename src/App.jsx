
import { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);

  function Counter() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1 className="px-4 py-2 rounded-lg mt-10 ml-10">
        {count}
      </h1>

      <button
        onClick={Counter}
        className="bg-lime-500 text-black px-4 py-2 rounded-lg mt-10 ml-10 cursor-pointer"
      >
        Click Me
      </button>
    </div>
  );
};

export default App;

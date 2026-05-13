// // // import "./App.css";
// import StudentCard from "./Components/StudentCard";
// import Counter from "./Components/Counter";
// const App = () => {
//   return (
//     <div className="container">
//       <h1>Student Cards</h1>

//       <StudentCard name="Rinki" course="BCA" roll="101" />
//       <StudentCard name="Rinku" course="MCA" roll="102" />
//       <StudentCard name="Nisha" course="B.Tech" roll="103" />
//        <Counter /> 
//     </div>
//   );
// };

// export default App;



import StudentCard from "./Components/Counter";
import { useState } from "react";

const counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 5);
  };

  const decrement = () => {
    setCount(count - 5);
  };

  return (
    <div>
      <h1>Counter Application</h1>

      <h2>Counter Value: {count}</h2>

      <button onClick={increment}>Increment</button>

      <button onClick={decrement} disabled={count === 0}>
        Decrement
      </button>

      {count > 20 && <h3>Maximum Limit Reached</h3>}
    </div>
  );
};

export default counter;































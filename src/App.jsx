import React, { useEffect, useState } from "react";
import Greeting from "./Greeting";
import Events from "./Events";
import Counter from "./Counter";
// import CyclingEvents from "./CyclingEvents";
// import Timer from "./CyclingEvents";

function App() {
  const [state, setState] = useState({ name: "Sema" });

  useEffect(() => {
    console.log("useEffect hooku cagirildi");
  }, [state.name]);

  const handleClick = () => {
    setState({ name: "Susen" });
  };
  return (
    <>
      <Greeting name="Susen" />
      <Greeting name="Sema" />
      <Greeting name="Tarana" />
      <Greeting name="Ali" />
      <Events />

      <div onClick={handleClick}>{state.name}</div>
      <Counter />

      {/* <CyclingEvents /> */}

      {/* <Timer /> */}
    </>
  );
}

export default App;

// class App extends React.Component {
//   state = {
//     name: "Sema",
//   };

//   handleClick = () => {
//     this.setState({ name: "Susen" });
//   };

//   render() {
//     return (
//       <div className="App" onClick={this.handleClick}>
//         {this.state.name}
//       </div>
//     );
//   }
// }

// export default App;

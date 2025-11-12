// import React from "react";

// class CyclingEvents extends React.Component {
//     constructor(props) {
//       super(props);
//       this.state = { count: 0 };
//       console.log("1️⃣ constructor çağırıldı");
//     }

//     static getDerivedStateFromProps(nextProps, prevState) {
//     if (nextProps.initialCount !== prevState.count) {
//         return { count: nextProps.initialCount };
//       }
//       return null;
//       // console.log("2️⃣ getDerivedStateFromProps çağırıldı");
//       // return null; // State dəyişmək istəsən yeni obyekt qaytar
//     }

//     componentDidMount() {
//       console.log("4️⃣ componentDidMount çağırıldı");
//       // Məsələn: API çağırışı burada edilir
//     }

//   // constructor(props) {
//   //   super(props);
//   //   this.state = { count: 0 };
//   // }

//   // shouldComponentUpdate(nextProps, nextState) {
//   //   console.log("2️⃣ shouldComponentUpdate çağırıldı");
//   //   return true; // false qaytarsan render baş verməz
//   // }

//   // getSnapshotBeforeUpdate(prevProps, prevState) {
//   //   console.log("4️⃣ getSnapshotBeforeUpdate çağırıldı");
//   //   return null; // Məsələn, scroll mövqeyi saxlamaq üçün istifadə olunur
//   // }

//   // componentDidUpdate(prevProps, prevState, snapshot) {
//   //   console.log("5️⃣ componentDidUpdate çağırıldı");
//   // }

//   render() {
//     console.log("3️⃣ render çağırıldı");
//     return (
//       <div>
//         <h1>Say: {this.state.count}</h1>
//         <button onClick={() => this.setState({ count: this.state.count + 1 })}>
//           Artır
//         </button>
//       </div>
//     );
//   }
// }

// export default CyclingEvents;

import React from "react";

class Timer extends React.Component {
  componentDidMount() {
    this.interval = setInterval(() => {
      console.log("İşləyir...");
    }, 1000);
  }

  componentWillUnmount() {
    console.log("Komponent silindi, interval təmizlənir...");
    clearInterval(this.interval);
  }

  render() {
    return <h1>Timer aktivdir</h1>;
  }
}

export default Timer;

// import React from "react";

// class CyclingEvents extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = { count: 0 };
//     // console.log("constructor method cagirildi");
//   }

//   shouldComponentUpdate(nextProps, nextState) {
//     console.log("shouldComponentUpdate metodu cagirildi");
//     return null;
//   }

//   getSnapshotBeforeUpdate(prevProps, prevState) {
//     console.log("getSnapshotBeforeUpdate metodu cagirildi");
//     return null;
//   }

//   componentDidUpdate(prevProps, prevState) {
//     console.log("componentDidUpdate metodu cagirildi");
//   }
//   // static getDerivedStateFromProps(props, state) {
//   //   console.log("getDerivedStateFromProps metodu cagirildi");
//   //   return null;
//   // }

//   // componentDidMount() {
//   //   console.log("componentDidMount methodu cagirildi");
//   // }
//   render() {
//     console.log("render metodu cagirildi");
//     return (
//       <div>
//         <h1>Say: {this.state.count}</h1>
//         <button onClick={() => this.setState({ count: this.state.count + 1 })}>
//           Artır
//         </button>
//       </div>
//     );
//   }
// }

// export default CyclingEvents;

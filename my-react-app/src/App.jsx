           //  1st

// function App() {
//   return (
//     <div>
//       <h1>Welcome to React</h1>
//       <p>This is my first React application</p>
//     </div>
//   );
// }

// export default App;
            


  //         2

// function App() {
//   return (
//     <div>
//       <Header/>
//       <Student
//         name="Mukeem"
//         course="b.tech"
//         attendance={90}
//       />
//       <Student
//         name="Rohit Kumar"
//         course="b.tech"
//         attendance={85}
//       />
//     </div>
//   );
// }

// export default App;




//       3


// function App() {
//   function showmessage() {
//     alert("Welcome to React world");
//   }

//   function dispalymassage() {
//     alert("swagat hai todda ish jeevan lai");
//   }

//   return (
//     <div>
//       <h1>example of on click buttton</h1>
//       <button onClick={showmessage}>click me</button>
//       <br />
//       <button onClick={dispalymassage}>dont click me</button>
//     </div>
//   );
// }

// export default App;


//                           4

// function Header() {
//   return <h1>Student Management System</h1>;
// }

// function Student(props) {
//   return (
//     <div>
//       <h2>Student Details</h2>
//       <p>Name: {props.name}</p>
//       <p>Course: {props.course}</p>
//       <p>Attendance: {props.attendance}%</p>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <Header />

//       <Student
//         name="Mukeem"
//         course="B.Tech "
//         attendance={74}
//       />
//           <br />
//       <Student
//         name="foxy"
//         course="M.BA"
//         attendance={79}
//       />
//     </div>
//   );
// }

// export default App;







// Practical 6: counter 



// import { useState } from 'react';

// function App() {
//   const [count, setCount] = useState(0);

//   function increaseCount() {
//     setCount(count + 1);
//   }

//   return (
//     <div>
//       <h1>React Counter</h1>

//       <h2>Count: {count}</h2>

//       <button onClick={increaseCount}>
//         Increase
//       </button>
//     </div>
//   );
// }

// export default App;




// Practical 7: Increase, Decrease aur Reset Counter

// 




// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//  const [roll, setRoll] = useState("");

//   function nameChange(event) {
//     setName(event.target.value);
//   }
    
//   function rollChange(event) {
//     setRoll(event.target.value);
//   }
//    function submitform(){
//     event.preventDefault();
//     alert[name +" "+roll]
//    }

//   return (
//     <div>
//       <h2>Student name</h2>
//       <form onSubmit={submitform}></form>
//       <input
//         type="text"
//         value={name}
//         onChange={nameChange}
//         placeholder="write your name"
//       />
//         <br />

//         <input type="text"
//         value={roll}
//         onChange={rollChange}
//         placeholder="write your roll"></input>
//       <h3>
//         Student name is {name}
//         <br/>
//       </h3>

//       <h3>studen roll is {roll}</h3>
//     </div>
//   );
// }

// export default App;









// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [roll, setRoll] = useState("");

//   function nameChange(event) {
//     setName(event.target.value);
//   }

//   function rollChange(event) {
//     setRoll(event.target.value);
//   }

//   function submitform(event) {
//     event.preventDefault();
//     alert(name + " " + roll);
//   }
    
//   return (
//     <div>
//       <h2>Student name</h2>

//       <form onSubmit={submitform}>
//         <input
//           type="text"
//           value={name}
//           onChange={nameChange}
//           placeholder="write your name"
//         />

//         <br />

//         <input
//           type="text"
//           value={roll}
//           onChange={rollChange}
//           placeholder="write your roll"
//         />

//         <br />

//         <button type="submit">Submit</button>
//       </form>

//        <h3>
//         Student name is {name}
//         <br />
//       </h3>
        
//       <h3>Student roll is {roll}</h3> 
//     </div>
//   );
// }



// export default App;








// import React from 'react';
// function App() {
//   const colleges = [
//     {
//       college: "AKG",
//       students: [
//         {
//           name: "Rahul Sharma",
//           course: "B.Tech CSE",
//           percentage: 92
//         },
//         {
//           name: "Aman Verma",
//           course: "B.Tech AIML",
//           percentage: 89
//         },
//         {
//           name: "Rohit Kumar",
//           course: "B.Tech IT",
//           percentage: 87
//         }
//       ]
//     },
//     {
//       college: "KIET",
//       students: [
//         {
//           name: "Priya Singh",
//           course: "B.Tech AIML",
//           percentage: 94
//         },
//         {
//           name: "Neha Gupta",
//           course: "B.Tech CSE",
//           percentage: 91
//         },
//         {
//           name: "Kunal Sharma",
//           course: "B.Tech IT",
//           percentage: 88
//         }
//       ]
//     },
//     {
//       college: "ABES EC",
//       students: [
//         {
//           name: "Amit Kumar",
//           course: "B.Tech CSE",
//           percentage: 96
//         },
//         {
//           name: "Mukeem",
//           course: "B.Tech AIML",
//           percentage: 93
//         },
//         {
//           name: "Nitin Kumar",
//           course: "B.Tech CSE",
//           percentage: 90
//         }
//       ]
//     }
//   ];

//   const collegeList = colleges.map(function (college, index) {
//     const studentList = college.students.map(function (student, studentIndex) {
//       return (
//         <div key={studentIndex}>
//           <p>Student Name: {student.name}</p>
//           <p>Course: {student.course}</p>
//           <p>Percentage: {student.percentage}%</p>
//         </div>
//       );
//     });

//     return (
//       <div key={index}>
//         <h2>{college.college}</h2>
//         {studentList}
//         <hr />
//       </div>
//     );
//   });

//   return (
//     <div>
//       <h1>AKTU College Student List</h1>
//       {collegeList}
//     </div>
//   );
// }

// export default App;


/// 








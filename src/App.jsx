import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbarecom from './navbarecom';
import Signin from './signin';
import Login from './login';
import Items from './Items';
import Additems from './Additems';
import Profile from './Profile';
import AdminLogin from './AdminLogin';
import Admindashboard from './Admindashboard';
import Cart from './Cart';
import PerformingItems from './PerformingItems';
import { Route, Routes } from 'react-router';
import './App.css'
import ManageItems from './ManageItems';
import ManageUsers from './ManageUsers';



function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
   <Route   element={<Navbarecom></Navbarecom>}>
   <Route path="/Login" element={<Login></Login>}></Route>
   <Route path="/signin" element={<Signin></Signin>}></Route>
   <Route path="/Items" element={<Items></Items>}></Route>
   <Route path="/Additems" element={<Additems></Additems>}></Route>
   <Route path="/Profile/:id" element={<Profile></Profile>}></Route>
   <Route path="/AdminLogin" element={<AdminLogin></AdminLogin>}></Route>
   <Route path="/Admindashboard" element={<Admindashboard></Admindashboard>}></Route>
   <Route path="/ManageItems" element={<ManageItems></ManageItems>}></Route>
   <Route path="/ManageUsers" element={<ManageUsers></ManageUsers>}></Route>
    <Route path="/Cart" element={<Cart></Cart>}></Route>
     <Route path="/PerformingItems" element={<PerformingItems></PerformingItems>}></Route>
    </Route>
  </Routes>
  )
}

export default App

//  <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
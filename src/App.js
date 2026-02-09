// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
// import React, { Suspense } from "react";
// import { Container, Typography } from "@mui/material";

// import Login from "./Login";

// function App() {
//   return (
//     <Container>
//       <Suspense fallback={<div>Loading Remote...</div>}>
//         <Login />
//       </Suspense>
//     </Container>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import DashboardLayout from "./DashboardLayout";
import HomeContainer from "./pages/HomeContainer";

function App() {
  //const isLoggedIn = !!localStorage.getItem("token"); // simple auth check
  const isLoggedIn = true
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={isLoggedIn ? <Navigate to="/dashboard/home" /> : <Login />}
        />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <DashboardLayout /> : <Navigate to="/" />}
        >
          {/* <Route path="home" element={<Home />} /> */}
          <Route path="home" element={<HomeContainer />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;





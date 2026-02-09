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
import MainLayout from "./layout/MainLayout";

function App() {
  //const isLoggedIn = !!localStorage.getItem("token"); // simple auth check
  const isLoggedIn = false
  return (
    <div style={{
      width: '100%',
      height: "100vh",
      margin: '0 auto',
      marginTop: -10   // center horizontally
    }}>
      {/* <Router>
        <Routes>
          <Route
            path="/"
            element={isLoggedIn ? <Navigate to="/dashboard/home" /> : <Login />}
          />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <MainLayout /> : <Navigate to="/" />}
          >

            <Route path="home" element={<HomeContainer />} />

          </Route>
        </Routes>
      </Router> */}
      <Router>
        <Routes>
          <Route
            path="/"
            element={<Login />}
          />
          <Route
            path="/dashboard"
            element={<MainLayout />}
          >

            <Route path="home" element={<HomeContainer />} />

          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;





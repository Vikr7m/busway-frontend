import React, { useState } from "react";
import './App.css';
// src/App.js
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/login/Login';


function App() {

  const [selectedPage, setSelectedPage] = useState("dashboard");
  const batchno = localStorage.getItem("batchNo");
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/passwordreset" element={<PasswordReset/>}/>
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;



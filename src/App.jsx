import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landinpage from "./Pages/Auth/Landing/Landinpage";
import Signup from "./Pages/Auth/Signup";
import Login from "./Pages/Auth/Login";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/landingPage" element={<Landinpage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

import React, { useContext } from "react";
import Singup from "./components/Singup";
import Login from "./components/Login";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import { dataContext } from "./context/UserContext";

function App()
{
  let {userData, setUserData}=useContext(dataContext)
  return (
    <Routes>
      <Route path="/singup" element={<Singup />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={userData && userData._id ? <Home /> : <Navigate to={"/login" }/>}
      />
    </Routes>
  );
}

export default App;
import React, { useEffect, useState } from "react";
import { createContext } from "react";
import axios from "axios";
import Singup from "../components/Singup";
import Login from "../components/Login";
import { useNavigate } from "react-router-dom";

export const dataContext = createContext()

function UserContext({children})
{
    const [userData, setUserData]=useState(null);

    let navigate = useNavigate()

    const serverUrl = "http://localhost:5000"

  const getUserData = async () => {
    try {
      const { data } = await axios.get(serverUrl + "/api/getuserdata", {
        withCredentials: true,
      });
      console.log(" getUserData response:", data); 
      setUserData(data);
      return data;
    } catch (error) {
      console.log(" Fetching user data failed:", error.message); 
      return null;
    }
  };

    const value = {
      serverUrl,
      userData,
      setUserData,
      getUserData
    };

    useEffect(()=>
    {   
        getUserData();
    },[])

    return(
        <dataContext.Provider value={value}>
            {children}
        </dataContext.Provider>
    )
}

export default UserContext;
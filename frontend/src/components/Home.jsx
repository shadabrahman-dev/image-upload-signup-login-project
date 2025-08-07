import React, { useContext } from "react";
import { dataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home()
{
    let { userData, setUserData, serverUrl } = useContext(dataContext);
    let navigate = useNavigate();

    if(!userData)
    {
        navigate("/login")
    }

    const handleLougOut = async ()=>
    {
        try {
            let data=await axios.post(serverUrl + "/api/logout",{},{withCredentials:true})
            setUserData(null);
        } catch (error) {
            console.log(error);
              
        }
    }
    

    return (
      <div className="w-full h-screen bg-lime-900 flex flex-col justify-center items-center gap-[20px]">
        <div className="w-[500px] bg-white h-[400px] rounded-lg overflow-hidden relative border-spacing-2 border-white">
          <img src={userData.profileImage} alt="" className="w-[100%] h-[100%]" />
        </div>
        <p className="text-white text-[20px] ">
          Hey
          <span className="text-yellow-500 text-[20px]">
            {" "}
            {userData.firstName}
          </span>{" "}
          , welcome to backend image upload Project
        </p>
        <button className="bg-blue-400 text-black px-[10px] py-[5px] rounded-lg" onClick={handleLougOut}>
          Loug out
        </button>
      </div>
    );
}
export default Home;

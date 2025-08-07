import { useContext, useState } from "react";
import { dataContext } from "../context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login()
{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
   const { serverUrl, userData, setUserData, getUserData } =
   useContext(dataContext);
    
    const navigate = useNavigate()

    const handleLogin = async (e) => {
      e.preventDefault();
      try {
        const {data} = await axios.post(
          serverUrl + "/api/login",
          {
            email,
            password,
          },
          { withCredentials: true }
        );
      setUserData(data.user);   
      let user=await getUserData();
       
       
       if (user && user._id) {
         navigate("/");
       }
    
      } catch (error) {
        
        console.log(error);
        
      }
    };

  return (
    <div className="w-full h-[100vh] bg-black flex justify-center items-center flex-col">
      <div className="w-[90%] max-w-[500px] h-[600px] bg-gray-500 rounded flex flex-col justify-center items-center gap-[20px]">
        <h1 className="text-white text-[20px] font-semibold">Log In</h1>
        <form
          className="w-full flex justify-center items-center flex-col gap-[20px]"
          onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="w-[80%] h-[50px] bg-white outline-none rounded-lg px-[10px] py-[5px] border-none"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <input
            type="password"
            placeholder="password"
            className="w-[80%] h-[50px] bg-white outline-none rounded-lg px-[10px] py-[5px] border-none "
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <button className="bg-blue-400 text-black px-[10px] py-[5px] rounded-lg">
            Log in
          </button>
          <p
            className="text-white cursor-pointer"
            onClick={() => navigate("/singup")}>
            Create new account ?{" "}
            <span className="text-blue-900">Sign up</span>
          </p>
        </form>
      </div>
    </div>
  );
}
export default Login;
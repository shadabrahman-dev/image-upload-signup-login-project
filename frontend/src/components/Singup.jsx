import { useRef, useState } from "react";
import dp from "../assets/blank-profile-picture.png";
import { useContext } from "react";
import { dataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Singup() {
  const { serverUrl, setUserData, getUserData } = useContext(dataContext);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [frontendImage, setFrontendImage] = useState(dp);
  const [backendImage, setBackendImage] = useState(null);

  const navigate = useNavigate();
  const file = useRef(null);

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      let formdata = new FormData();
      formdata.append("firstName", firstName);
      formdata.append("lastName", lastName);
      formdata.append("userName", userName);
      formdata.append("email", email);
      formdata.append("password", password);
      if (backendImage) {
        formdata.append("profileImage", backendImage);
      }

      await axios.post(serverUrl + "/api/singup", formdata, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

    const user = await getUserData();
    console.log("User after signup:", user); 

    if (user && user._id) {
      setUserData(user);
      navigate("/");
    } else {
      console.log(" User data not received after signup");
    }
    } catch (error) {
      console.log("Signup failed:", error);
    }
  };

  const handleImage = (e) => {
    let file = e.target.files[0];
    setBackendImage(file);
    let image = URL.createObjectURL(file);
    setFrontendImage(image);
  };

  return (
    <div className="w-full h-[100vh] bg-black flex justify-center items-center flex-col">
      <div className="w-[90%] max-w-[500px] h-[600px] bg-gray-500 rounded flex flex-col justify-center items-center gap-[20px]">
        <h1 className="text-white text-[20px] font-semibold">Sign Up</h1>
        <form
          className="w-full flex justify-center items-center flex-col gap-[20px]"
          onSubmit={handleSignUp}>
          <input type="file" ref={file} hidden onChange={handleImage} />
          <div className="w-[100px] bg-white h-[100px] rounded-full overflow-hidden relative border-spacing-2 border-white">
            <img src={frontendImage} alt="" className="w-[100%] h-[100%]" />
            <div
              className="w-[100%] h-[100%] bg-black top-0 absolute opacity-0 hover:opacity-50 cursor-pointer flex justify-center items-center text-white text-[20px] font-extrabold"
              onClick={() => file.current.click()}>
              +
            </div>
          </div>
          <div className="w-[80%] h-[50px] justify-center items-center gap-[10px] flex">
            <input
              type="text"
              placeholder="First name"
              className="w-[50%] h-[100%] bg-white outline-none rounded-lg px-[10px] py-[5px] border-none"
              onChange={(e) => setFirstName(e.target.value)}
              value={firstName}
            />
            <input
              type="text"
              placeholder="Last name"
              className="w-[50%] h-[100%] bg-white outline-none rounded-lg px-[10px] py-[5px] border-none"
              onChange={(e) => setLastName(e.target.value)}
              value={lastName}
            />
          </div>
          <input
            type="text"
            placeholder="User name"
            className="w-[80%] h-[50px] bg-white outline-none rounded-lg px-[10px] py-[5px] border-none"
            onChange={(e) => setUserName(e.target.value)}
            value={userName}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-[80%] h-[50px] bg-white outline-none rounded-lg px-[10px] py-[5px] border-none"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-[80%] h-[50px] bg-white outline-none rounded-lg px-[10px] py-[5px] border-none"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <button className="bg-blue-400 text-black px-[10px] py-[5px] rounded-lg">
            Sign up
          </button>
          <p
            className="text-white cursor-pointer"
            onClick={() => navigate("/login")}>
            Already have an account?{" "}
            <span className="text-blue-900">Login</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Singup;

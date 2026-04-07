import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaGithub, FaFacebook } from "react-icons/fa";
import { useState } from "react";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // simple validation
    if(email && password){
      navigate("/home");   // redirect to home page
    }else{
      alert("Please enter email and password");
    }
  };

  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">

      <div className="w-[85%] h-[80%] border border-gray-500 rounded-2xl flex items-center justify-between px-16 bg-black/80">

        {/* Left Section */}
        <div className="w-1/2 text-white">

          <h1 className="text-4xl font-bold mb-8">food.</h1>

          <img
            src="https://pngimg.com/uploads/burger_sandwich/burger_sandwich_PNG4135.png"
            className="w-[420px]"
          />

        </div>

        {/* Login Form */}
        <form 
          onSubmit={handleLogin}
          className="bg-[#1e1e1e] text-white p-8 rounded-xl w-[350px] shadow-xl"
        >

          <h2 className="text-2xl font-semibold text-center mb-6">
            Login
          </h2>

          <div className="mb-4">
            <label className="text-sm">Email</label>
            <input
              type="email"
              placeholder="username@gmail.com"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full mt-1 p-2 rounded bg-gray-200 text-black"
            />
          </div>

          <div className="mb-2">
            <label className="text-sm">Password</label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full mt-1 p-2 rounded bg-gray-200 text-black"
            />
          </div>

          <p className="text-xs text-right text-gray-400 mb-4">
            Forgot Password?
          </p>

          <button
            type="submit"
            className="w-full bg-orange-500 py-2 rounded font-semibold"
          >
            Sign in
          </button>

          <p className="text-center text-sm my-4">
            or continue with
          </p>

          <div className="flex justify-center gap-4 mb-4">
            <button type="button" className="bg-white text-black p-2 rounded-full">
              <FaGoogle />
            </button>

            <button type="button" className="bg-white text-black p-2 rounded-full">
              <FaGithub />
            </button>

            <button type="button" className="bg-white text-black p-2 rounded-full">
              <FaFacebook />
            </button>
          </div>

          <p className="text-center text-xs">
            Don't have an account yet?
            <Link to="/register" className="text-orange-400 ml-1">
              Register
            </Link>
          </p>

        </form>

      </div>
    </div>
  );
}
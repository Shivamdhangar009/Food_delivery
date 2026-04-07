import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Register() {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");

  const handleRegister = (e)=>{
    e.preventDefault();

    if(!email || !password || !confirmPassword){
      alert("Please fill all fields");
      return;
    }

    if(password !== confirmPassword){
      alert("Passwords do not match");
      return;
    }

    alert("Registration Successful");
    navigate("/");
  }

  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">

      <div className="w-[85%] h-[80%] border border-gray-500 rounded-2xl flex items-center justify-between px-16 bg-black/80">

        {/* Left Section (Same as Login) */}
        <div className="w-1/2 text-white">

          <h1 className="text-4xl font-bold mb-8">
            food.
          </h1>

          <img
            src="https://cdn.pixabay.com/photo/2021/12/30/11/33/italian-cuisine-6903774_1280.jpg"
            className="w-[400px]"
          />

        </div>

        {/* Register Form */}
        <form
          onSubmit={handleRegister}
          className="bg-[#1e1e1e] text-white p-8 rounded-xl w-[350px] shadow-xl"
        >

          <h2 className="text-2xl font-semibold text-center mb-6">
            Register
          </h2>

          {/* Email */}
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

          {/* Password */}
          <div className="mb-4">
            <label className="text-sm">Password</label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full mt-1 p-2 rounded bg-gray-200 text-black"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="text-sm">Confirm Password</label>
            <input
              type="password"
              placeholder="Repeat password"
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
              className="w-full mt-1 p-2 rounded bg-gray-200 text-black"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 py-2 rounded font-semibold"
          >
            Register
          </button>

          <p className="text-center text-xs mt-4">
            Already have an account?
            <Link to="/" className="text-orange-400 ml-1">
              Login
            </Link>
          </p>

        </form>

      </div>
    </div>
  );
}   
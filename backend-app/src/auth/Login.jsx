import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {ToastContainer, toast } from 'react-toastify';

const Login = () => {
  const [form , setForm] = useState({
    email : "",
    password : ""
})
const navigate = useNavigate()

const handleInputChange = (e) => {
setForm({...form ,  [e.target.type] : e.target.value });
} 

console.log(form);


   const handleSubmit = async (e) => {
    e.preventDefault()
   try {
    const rawUrl = import.meta.env.VITE_BASE_URL || "http://localhost:5500"
    const API = rawUrl.replace(/\/+$/, ''); 
    const response  = await fetch(`${API}/api/auth/login` , {
      method : 'POST',
      headers : {
        'Content-Type' : "application/json"
      },
      body : JSON.stringify(form)
    })

    const body = await response.json()
    console.log(body);

    if(body.status && body.token){
      localStorage.setItem("token" , body.token);
      toast.success(body.message)
     setTimeout(() => {
      navigate("/")
     }, 2000);
    } else {
      alert(body.message || "Invalid credentials");
    }
    
   } catch (error) {
    console.log(error.message);
    
   }

   }

  return (
    <><div className="h-screen flex flex-col gap-5 w-full items-center pt-5 bg-gray-200">
    <div>
        <h1 className="text-4xl ">Login</h1>
    </div>
  <div className="border border-1 h-[300px] w-[340px] rounded-2xl pt-9 bg-white p-3 flex flex-col gap-8">
   <input type="email" placeholder="Enter Your Email" className="border-1 outline-none w-full rounded p-1 pl-2" onChange={handleInputChange} value={form.email}/>
   <input type="password" placeholder="Enter Your Password" className="border-1 outline-none w-full rounded p-1 pl-2" onChange={handleInputChange} value={form.password}/>
   <button className="border text-xl rounded cursor-pointer bg-purple-600 text-white p-1 " onClick={handleSubmit}>Login</button>
<Link to={"/signup"}>       <p className="text-sm text-center hover:underline hover:cursor-pointer">Don't have an Account? ,Signup</p></Link>
  </div>

</div>
<ToastContainer />
    </>
  )
}

export default Login

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const Signup = () => {
  const navigate = useNavigate()
    const [form , setForm] = useState({
        username : "",
        email : "",
        password : ""
    })

   const handleInputChange = (e) => {
   setForm({...form ,  [e.target.name] : e.target.value });
   } 

   const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      
      
      const rawUrl = import.meta.env.VITE_BASE_URL || "http://localhost:5500"
      const API = rawUrl.replace(/\/+$/, ''); 
      const data = await fetch(`${API}/api/auth/signup` , {
        method : "POST",
        headers : {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify(form)
      });
      // console.log(data);
      const body = await data.json();
      console.log(body);

      if(!body.status == "false"){
        return toast.error("Invalid Credentials")
      }
      if(body.status == "true" && body.token){
        localStorage.setItem("token" , body.token)
         toast.success(body.message)
        setTimeout(() => {
          navigate("/")
        }, 3000);
      }
      
      
    } catch (error) {
      console.log(error.message);
      
    }
   }
    // console.log(form);
    
  return (
    <><div className="h-screen flex flex-col gap-5  items-center pt-5 bg-gray-200 w-full">
    <div>
        <h1 className="text-4xl ">Signup</h1>
    </div>
  <div className="border border-1 h-[330px] w-[340px] rounded-2xl bg-white p-4 flex flex-col gap-8">
   <input type="username" name="username" placeholder="Enter Your Username" className="border-1 outline-none w-full rounded p-1 pl-2" onChange={handleInputChange} value={form.username}/>
   <input type="email" name="email" placeholder="Enter Your Email" className="border-1 outline-none w-full rounded p-1 pl-2" onChange={handleInputChange} value={form.email}/>
   <input type="password" name="password" placeholder="Enter Your Password" className="border-1 outline-none w-full rounded p-1 pl-2" onChange={handleInputChange} value={form.password}/>
   <button className="border text-xl rounded cursor-pointer bg-purple-600 text-white p-1 " onClick={handleSubmit}>Signup</button>
   <Link to={"/login"}><p className="text-sm text-center hover:underline hover:cursor-pointer">Already have an Account? ,Login</p></Link>
  </div>

</div>
   <ToastContainer />
    </>
  )
}

export default Signup

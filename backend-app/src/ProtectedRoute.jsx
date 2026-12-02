import React, { useEffect } from 'react'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({children}) => {
  const [verified,setVerified] = React.useState(null);

  const token = localStorage.getItem("token");




useEffect(() => {
const checkToken = async () => {
    if(!token){
        setVerified(false)
        return
    }

    try {
      const response = await fetch("http://localhost:5500/api/auth/verify",{
        method : 'POST',
        headers : {'Content-Type' : "application/json"},
        body : JSON.stringify({token})
      });

      const data = await response.json();


      if(data.status == "true"){
        setVerified(true)
      }else{
        localStorage.removeItem("token")
        setVerified(false)
      }




    } catch (error) {
        setVerified(false);
        console.log(error.message);
        
    }
}

checkToken()

},[token])
if (verified === null) return <p className="text-center mt-10">Checking...</p>;
if (verified === false) return <Navigate to="/login" replace />;

return children;

}

export default ProtectedRoute

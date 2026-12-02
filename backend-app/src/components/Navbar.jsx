import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Navbar = () => {
  const token = localStorage.getItem("token");
  console.log(token);
  const navigate  = useNavigate()
  const li = [
    { name: "Home", path: "/" },
    { name: "Users", path: "/users" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
  ];


  const logoutHandler = () => {
    localStorage.removeItem("token")
    setTimeout(() => {
      toast.success("Logout SuccessFully!")
      navigate("/login")
    }, 2000);
  }

  return (
    <nav className="p-3 bg-purple-500 flex justify-between items-center text-lg text-white">
      <div>
        <h1>Back-End App</h1>
      </div>
      <div className="flex gap-8">
        {li && li.length > 0 ? (
          li.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.name}
            </Link>
          ))
        ) : (
          <p>Loading...</p>
        )}
      </div>
      <div className="gap-3 flex">
        {token && token ? <button onClick={() => logoutHandler()}>Logout</button> : <><Link to={"/signup"}><button>Signup</button></Link>
        <Link to={"/login"}><button>Login</button></Link></>}
      </div>
    </nav>
  );
};

export default Navbar;

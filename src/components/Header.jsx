import Login from "./Login";   
import { Link } from "react-router-dom"; 
function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">Welcome to the Internship Portal</Link>
     <Link to="/login" className="text-right text-1xl font-bold hover:bg-blue-500 border border-white "> Login</Link>
    </header>
  );
}

export default Header;
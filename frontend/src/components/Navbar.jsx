import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center p-4 bg-black text-white shadow-md">
      <h1 className="text-xl font-bold">Ethiopia Tourism 🇪🇹</h1>
      <div className="flex gap-4 items-center">
        <button onClick={() => navigate("/home")} className="hover:text-gray-300">Home</button>
        <button onClick={handleLogout} className="bg-red-500 px-4 py-1 rounded hover:bg-red-600">Logout</button>
      </div>
    </div>
  );
}
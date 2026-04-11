import { useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate,Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const [form, setForm] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      if (!form.email || !form.password) {
        toast.error("Please fill in all fields");
        return;
      }

      const { data } = await API.post("/auth/login", form);
      login(data);
      
      toast.success(`Welcome back, ${data.user.name}!`);
      
      if (data.user.role === "mentor") navigate("/mentor");
      else navigate("/student");
    } catch (error) {
      console.error('Login error:', error);
      toast.error("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-600 via-slate-900 to-pink-600 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl font-bold">M</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-white/80">Sign in to continue your mentorship journey</p>
          </div>

          <div className="space-y-4">
            <input 
              placeholder="Email Address" 
              type="email"
              onChange={(e)=>setForm({...form,email:e.target.value})}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white  placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all backdrop-blur"
            />
            <input 
              placeholder="Password" 
              type="password"
              onChange={(e)=>setForm({...form,password:e.target.value})}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white  placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all backdrop-blur"
            />
            <button 
              onClick={handleSubmit}
              className="w-full bg-white  text-purple-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-[1.02] shadow-lg"
            >
              Sign In
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-white/80">
              Don't have an account?{' '}
              <Link to="/register" className=" font-semibold hover:text-gray-200 transition-colors">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
import { useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Register = () => {
  const [form, setForm] = useState({ role: "student" });

  const handleSubmit = async () => {
    try {
      if (!form.name || !form.email || !form.password) {
        toast.error("Please fill in all fields");
        return;
      }

      await API.post("/auth/register", form);
      toast.success("Registration successful! Please login.");
    } catch (error) {
      console.error('Registration error:', error);
      toast.error("Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl font-bold">M</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Join MentorHub</h2>
            <p className="text-white/80">Start your journey as a mentor or student</p>
          </div>

          <div className="space-y-4">
            <input 
              placeholder="Full Name" 
              onChange={(e)=>setForm({...form,name:e.target.value})}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all backdrop-blur"
            />
            <input 
              placeholder="Email Address" 
              type="email"
              onChange={(e)=>setForm({...form,email:e.target.value})}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all backdrop-blur"
            />
            <input 
              placeholder="Password" 
              type="password"
              onChange={(e)=>setForm({...form,password:e.target.value})}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all backdrop-blur"
            />
            
            <div className="relative">
              <select 
                onChange={(e)=>setForm({...form,role:e.target.value})}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all backdrop-blur appearance-none cursor-pointer"
              >
                <option value="student" className="text-gray-900">🎓 Student</option>
                <option value="mentor" className="text-gray-900">👨‍🏫 Mentor</option>
              </select>
            </div>

            <button 
              onClick={handleSubmit}
              className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-[1.02] shadow-lg"
            >
              Create Account
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-white/80">
              Already have an account?{' '}
              <Link to="/login" className="text-white font-semibold hover:text-gray-200 transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
import { useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

const MentorshipPage = () => {
  const [form, setForm] = useState({});

  const submit = async () => {
    await API.post("/leads", form);
    alert("Submitted!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Transform Your Career with
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-600 to-green-600"> Expert Mentorship</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect with industry experts who will guide you towards your professional goals
          </p>
          <div className="flex justify-center space-x-4">
            <Link 
              to="/login" 
              className="bg-white text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors border border-gray-300"
            >
              Sign In
            </Link>
            <Link 
              to="/register" 
              className="bg-gradient-to-r from-lime-600 to-green-600 text-white px-6 py-3 rounded-lg font-medium hover:from-red-700 hover:to-yellow-700 transition-all transform hover:scale-105"
            >
              Start Your Journey
            </Link>
          </div>
        </div>

        <div className="max-w-2xl mx-auto bg-rose rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Apply for Mentorship</h2>
          <div className="space-y-4">
            <input 
              placeholder="Full Name" 
              onChange={(e)=>setForm({...form,name:e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            <input 
              placeholder="Email Address" 
              type="email"
              onChange={(e)=>setForm({...form,email:e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            <input 
              placeholder="Phone Number" 
              onChange={(e)=>setForm({...form,phone:e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            <input 
              placeholder="Target Year for Goal" 
              onChange={(e)=>setForm({...form,targetYear:e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            <button 
              onClick={submit}
              className="w-full bg-gradient-to-r from-lime-600 to-green-600 text-white py-3 rounded-lg font-medium hover:from-red-700 hover:to-yellow-700 transition-all transform hover:scale-[1.02]"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorshipPage;
import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";

const StudentDashboard = () => {
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState([]);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await API.get(`/reviews/${user._id}`);
        console.log('Fetched reviews:', res.data);
        setReviews(res.data);
      } catch (error) {
        console.error('Error fetching reviews:', error);
      }
    };
    
    const fetchSummaries = async () => {
      try {
        const res = await API.get(`/ai/summaries/${user._id}`);
        if (res.data.length > 0) {
          // Get the latest summary
          const latestSummary = res.data[0];
          setSummary(latestSummary.summary);
        }
      } catch (error) {
        console.error('Error fetching summaries:', error);
      }
    };
    
    fetchReviews();
    fetchSummaries();
  }, [user._id]);

  const generateSummary = async (text, reviewId) => {
    if (loadingSummary) return; // Prevent multiple clicks
    
    setLoadingSummary(true);
    try {
      const res = await API.post("/ai/summary", { 
        text, 
        studentId: user._id, 
        reviewId 
      });
      setSummary(res.data.summary);
      toast.success("AI summary generated and saved!");
    } catch (error) {
      console.error('Error generating summary:', error);
      toast.error("Failed to generate AI summary. Please try again.");
    } finally {
      setLoadingSummary(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Dashboard</h1>
          <p className="text-gray-600">Track your progress and mentor feedback</p>
        </div>

        {/* Progress Overview Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Reviews</p>
                <p className="text-2xl font-bold text-gray-900">{reviews.length}</p>
              </div>
            
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">AI Summaries</p>
                <p className="text-2xl font-bold text-gray-900">{summary.length > 0 ? summary.length : 0}</p>
              </div>
              
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Progress Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {reviews.length > 0 ? Math.min(100, Math.round((summary.length / reviews.length) * 100)) : 0}%
                </p>
              </div>
             
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Active Status</p>
                <p className="text-lg font-bold text-green-600">On Track</p>
              </div>
             
            </div>
          </div>
        </div>

        {/* Progress Bar Section */}
        {reviews.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Progress</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Review Analysis</span>
                  <span>{Math.min(100, Math.round((summary.length / reviews.length) * 100))}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.round((summary.length / reviews.length) * 100))}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Engagement Level</span>
                  <span>{reviews.length >= 3 ? 'High' : reviews.length >= 1 ? 'Medium' : 'Low'}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-500 ${
                      reviews.length >= 3 ? 'bg-green-500 w-full' : 
                      reviews.length >= 1 ? 'bg-yellow-500 w-2/3' : 'bg-red-500 w-1/3'
                    }`}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {summary.length > 0 && (
          <div className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2"></span> AI-Generated Summary
            </h3>
            <ul className="space-y-2">
              {summary.map((s,i) => (
                <li key={i} className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span className="text-gray-700">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">Mentor Reviews</h2>
          
          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map(r => (
                <div key={r._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white font-semibold">M</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Mentor Feedback</h3>
                        <p className="text-sm text-gray-500">Mentor: {r.mentorName}</p>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">{r.feedback}</p>
                  
                  <button 
                    onClick={()=>generateSummary(r.feedback, r._id)}
                    disabled={loadingSummary}
                    className="w-full bg-gradient-to-r from-green-600 to-red-600 text-white py-2 px-4 rounded-lg font-medium hover:from-lime-700 hover:to-green-700 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
                  >
                    {loadingSummary ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      "Generate AI Summary"
                    )}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">📚</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Reviews Yet</h3>
              <p className="text-gray-600">Your mentor hasn't provided any feedback yet. Check back soon!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
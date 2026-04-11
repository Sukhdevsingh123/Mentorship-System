import { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

const MentorDashboard = () => {
  const [students, setStudents] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    API.get("/students").then(res => setStudents(res.data.students));
  }, []);

  const submitReview = async () => {
    if (!selected || !feedback.trim()) {
      toast.error("Please select a student and provide feedback");
      return;
    }

    try {
      await API.post("/reviews", {
        studentId: selected,
        feedback
      });
      toast.success("Review submitted successfully!");
      setFeedback(""); // Clear feedback after submission
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error("Failed to submit review. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mentor Dashboard</h1>
          <p className="text-gray-600">Guide and review your students' progress</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Students</h2>
            {students.map(s => (
              <div key={s._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{s.name}</h3>
                    <p className="text-sm text-gray-500">Student ID: {s.studentId}</p>
                  </div>
                  <button 
                    onClick={()=>setSelected(s.studentId)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selected === s.studentId 
                        ? 'bg-red-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {selected === s.studentId ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Write Review</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              {selected ? (
                <div className="space-y-4">
                  <p className="text-sm text-green-600 font-medium">✓ Student selected for review</p>
                  <textarea 
                    onChange={(e)=>setFeedback(e.target.value)}
                    placeholder="Provide detailed feedback on the student's progress..."
                    className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  />
                  <button 
                    onClick={submitReview}
                    className="w-full bg-gradient-to-r from-lime-600 to-green-600 text-white py-3 rounded-lg font-medium hover:from-lime-700 hover:to-yellow-700 transition-all transform hover:scale-[1.02]"
                  >
                    Submit Review
                  </button>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📝</span>
                  </div>
                  <p>Select a student to write a review</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;
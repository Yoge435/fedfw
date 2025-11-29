import React, { useState } from 'react';

// --- Types and Data for RegistrationPage ---
interface Course {
  id: string;
  name: string;
  schedule: string;
  credits: number;
}

const courses: Course[] = [
  { id: 'MATH101', name: 'Calculus I', schedule: 'Mon/Wed/Fri - 9:00 AM', credits: 4 },
  { id: 'CS202', name: 'Data Structures', schedule: 'Tue/Thu - 11:00 AM', credits: 3 },
  { id: 'ENGL150', name: 'Academic Writing', schedule: 'Mon/Wed - 2:00 PM', credits: 3 },
  { id: 'PHYS101', name: 'Physics for Engineers', schedule: 'Tue/Thu - 9:00 AM', credits: 4 },
  { id: 'ART300', name: 'Digital Art Fundamentals', schedule: 'Wed - 4:00 PM', credits: 2 },
];
const MAX_CREDITS = 12;

// --- LoginPage Component (Inline) ---
const LoginPage: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('student@uni.edu');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Simulated Authentication Check
    if (email === 'student@uni.edu' && password === 'password123') {
      onLoginSuccess();
    } else {
      setError('Invalid email or password. Use student@uni.edu and password123.');
    }
  };

  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-xl rounded-xl p-8">
          <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">Student Login</h2>
          <form onSubmit={handleSubmit}>
            
            {error && (
              <p className="text-red-600 text-sm text-center mb-4 p-2 bg-red-50 rounded-lg border border-red-200">{error}</p>
            )}

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
              <input 
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 focus:ring-indigo-500 focus:border-indigo-500" 
                id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password</label>
              <input 
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 focus:ring-indigo-500 focus:border-indigo-500" 
                id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <button 
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-150 shadow-md hover:shadow-lg"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// --- RegistrationPage Component (Inline) ---
const RegistrationPage: React.FC = () => {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  
  const totalCredits = courses
    .filter(c => selectedCourses.includes(c.id))
    .reduce((sum, c) => sum + c.credits, 0);
  
  const creditProgress = (totalCredits / MAX_CREDITS) * 100;

  const handleSelect = (id: string, credits: number) => {
    setSelectedCourses(prev => {
      if (prev.includes(id)) {
        return prev.filter(cid => cid !== id);
      } else {
        if (totalCredits + credits <= MAX_CREDITS) {
          return [...prev, id];
        } else {
          alert(`Cannot select. Max credit limit is ${MAX_CREDITS}.`);
          return prev;
        }
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCourses.length === 0) {
        alert('Please select at least one course.');
        return;
    }
    alert(`Enrollment Confirmed! You registered for ${selectedCourses.length} courses totaling ${totalCredits} credits.`);
  };

  return (
    <div className="bg-gray-50 flex items-center justify-center min-h-screen py-12">
      <div className="w-full max-w-3xl px-4">
        <div className="bg-white shadow-2xl rounded-xl p-8 sm:p-10">
          <h2 className="text-3xl font-extrabold text-center text-indigo-700 mb-2">Course Selection & Scheduling</h2>
          <p className="text-center text-gray-500 mb-8">Logged in as S1234567 | Term: Fall 2025</p>

          {/* Credit Progress Bar */}
          <div className="mb-8 p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-500">
              <h3 className="text-lg font-semibold text-indigo-800 mb-2">
                  Credits Selected: <span className="text-2xl font-extrabold">{totalCredits}</span> / {MAX_CREDITS}
              </h3>
              <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                      className="h-3 rounded-full bg-indigo-600 transition-all duration-500" 
                      style={{ width: `${creditProgress}%` }}
                  ></div>
              </div>
          </div>

          <form onSubmit={handleSubmit}>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Available Courses</h3>
            
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {courses.map(course => (
                  <div key={course.id} className="flex items-center p-4 border rounded-lg hover:bg-gray-50 transition duration-100">
                      <input 
                          id={`course-${course.id}`} 
                          type="checkbox" 
                          checked={selectedCourses.includes(course.id)}
                          onChange={() => handleSelect(course.id, course.credits)}
                          className="h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 mt-0.5 cursor-pointer"
                      />
                      <div className="ml-4 text-sm flex-grow">
                          <label htmlFor={`course-${course.id}`} className="font-bold text-gray-900 cursor-pointer">
                              {course.name} ({course.id})
                          </label>
                          <p className="text-gray-600 text-xs">{course.schedule}</p>
                      </div>
                      <span className="text-sm font-semibold text-indigo-700">
                          {course.credits} Cr
                      </span>
                  </div>
              ))}
            </div>

            {/* Submit */}
            <div className="flex justify-center mt-8">
              <button 
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-10 rounded-lg focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 transition duration-200 shadow-lg" 
                type="submit"
              >
                Enroll Now ({totalCredits} Credits)
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};


// --- Main App Component ---
const App: React.FC = () => {
  // Use state to manage the view based on authentication status
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="App">
      {isAuthenticated ? (
        // Renders the Course Registration page after login
        <RegistrationPage />
      ) : (
        // Renders the Login Page first
        <LoginPage onLoginSuccess={() => setIsAuthenticated(true)} />
      )}
    </div>
  );
};

export default App;


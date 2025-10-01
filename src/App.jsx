import { useState, useEffect, useCallback } from "react";

// 1. Mock Data Store to replace the external API
const mockStudents = [
  { id: 1, name: "Alice Johnson", course: "BSIT" },
  { id: 2, name: "Bob Smith", course: "BSEE" },
  { id: 3, name: "Charlie Brown", course: "BSIT" },
  { id: 4, name: "Dana Scully", course: "BSED" },
  { id: 5, name: "Fox Mulder", course: "BSIT" },
  { id: 6, name: "Eve Polastri", course: "BSIT" },
  { id: 7, name: "Ryan Gosling", course: "BSEE" },
];

/**
 * Simulates an asynchronous API fetch with a delay.
 * @param {any} data - The data to resolve with.
 * @param {number} delay - The delay in milliseconds.
 * @returns {Promise<any>}
 */
const simulateFetch = (data, delay = 500) => {
  return new Promise(resolve => {
    setTimeout(() => resolve(data), delay);
  });
};

function App() {
  const [students, setStudents] = useState([]);
  const [student, setStudent] = useState(null);
  const [courseStudents, setCourseStudents] = useState([]);
  const [courseFilter, setCourseFilter] = useState("");
  
  // Loading states for a better UX
  const [loadingAll, setLoadingAll] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [loadingFilter, setLoadingFilter] = useState(false);

  // 1. Fetch all students (on mount) - Simulates GET /students
  useEffect(() => {
    const fetchAllStudents = async () => {
      try {
        setLoadingAll(true);
        const data = await simulateFetch(mockStudents);
        setStudents(data);
      } catch (err) {
        console.error("Error fetching students:", err);
      } finally {
        setLoadingAll(false);
      }
    };
    fetchAllStudents();
  }, []);

  // 2. Fetch student by ID - Simulates GET /students/:id
  const getStudentById = useCallback(async (id) => {
    try {
      setLoadingDetails(true);
      setStudent(null);
      // Find the student in mock data
      const data = await simulateFetch(mockStudents.find(s => s.id === id));
      setStudent(data);
    } catch (err) {
      console.error("Error fetching student:", err);
      setStudent({ id: 0, name: "Error fetching student.", course: "" });
    } finally {
      setLoadingDetails(false);
    }
  }, []);

  // 3. Filter students by course - Simulates GET /students/filter?course=X
  const filterByCourse = useCallback(async () => {
    if (!courseFilter.trim()) {
      setCourseStudents([]);
      return;
    }
    try {
      setLoadingFilter(true);
      setCourseStudents([]);
      // Filter the mock data based on the input
      const filtered = mockStudents.filter(s =>
        s.course.toLowerCase().includes(courseFilter.toLowerCase().trim())
      );
      const data = await simulateFetch(filtered, 700);
      setCourseStudents(data);
    } catch (err) {
      console.error("Error filtering students:", err);
    } finally {
      setLoadingFilter(false);
    }
  }, [courseFilter]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-inter">
      {/* Tailwind CSS and Font Loaders */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
      <script src="https://cdn.tailwindcss.com"></script>

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center py-6 bg-white rounded-xl shadow-lg border-b-4 border-indigo-500">
          <h1 className="text-3xl font-extrabold text-indigo-700">
            📚 Student Data Client (Simulated API)
          </h1>
          <p className="text-gray-500 mt-1">
            Now using an in-memory data store for immediate functionality.
          </p>
        </header>

        {/* All Students Section */}
        <section className="bg-white p-6 rounded-xl shadow-lg border border-indigo-100">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-600">
            All Registered Students
          </h2>
          {loadingAll ? (
            <p className="text-gray-500 animate-pulse">Loading all students...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {students.map(s => (
                <div key={s.id} className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg shadow-sm hover:shadow-md transition duration-200">
                  <span className="text-sm font-medium text-gray-700">
                    {s.name} (<span className="font-mono text-indigo-800">{s.course}</span>)
                  </span>
                  <button
                    onClick={() => getStudentById(s.id)}
                    className="ml-4 px-3 py-1 text-xs font-medium text-white bg-indigo-500 rounded-full hover:bg-indigo-600 transition duration-150 transform hover:scale-105 active:scale-95"
                    aria-label={`View details for ${s.name}`}
                  >
                    Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Student by ID Section */}
        <section className="bg-white p-6 rounded-xl shadow-lg border border-green-100">
          <h2 className="text-2xl font-semibold mb-4 text-green-600">
            Student Details Lookup
          </h2>
          {loadingDetails ? (
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ) : student ? (
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm">
                <b className="font-bold text-green-700">ID:</b> {student.id}
              </p>
              <p className="text-lg">
                <b className="font-bold text-green-700">Name:</b> {student.name}
              </p>
              <p className="text-base">
                <b className="font-bold text-green-700">Course:</b> {student.course}
              </p>
            </div>
          ) : (
            <p className="text-gray-500">Click "Details" next to a student to see their information.</p>
          )}
        </section>

        {/* Filter by Course Section */}
        <section className="bg-white p-6 rounded-xl shadow-lg border border-yellow-100">
          <h2 className="text-2xl font-semibold mb-4 text-yellow-600">
            Filter Students by Course
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <input
              type="text"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              placeholder="Enter course (e.g., BSIT)"
              className="flex-grow p-2 border border-gray-300 rounded-lg focus:ring-yellow-500 focus:border-yellow-500 shadow-sm"
              aria-label="Enter course to filter"
            />
            <button
              onClick={filterByCourse}
              disabled={loadingFilter || !courseFilter.trim()}
              className={`w-full sm:w-auto px-6 py-2 text-white font-semibold rounded-lg shadow-md transition duration-150 ${
                loadingFilter
                  ? 'bg-yellow-400 cursor-not-allowed'
                  : 'bg-yellow-500 hover:bg-yellow-600 transform hover:scale-[1.02] active:scale-95 disabled:opacity-50'
              }`}
            >
              {loadingFilter ? 'Filtering...' : 'Filter'}
            </button>
          </div>

          <h3 className="text-xl font-medium mt-6 mb-2 text-gray-700">Results:</h3>
          {loadingFilter ? (
            <p className="text-gray-500 animate-pulse">Searching for students in {courseFilter}...</p>
          ) : courseStudents.length > 0 ? (
            <ul className="space-y-2">
              {courseStudents.map(s => (
                <li key={s.id} className="p-3 bg-yellow-50 rounded-md border border-yellow-200 text-gray-700">
                  <span className="font-medium">{s.name}</span> (<span className="font-mono text-yellow-800">{s.course}</span>)
                </li>
              ))}
            </ul>
          ) : courseFilter.trim() && !loadingFilter ? (
             <p className="text-gray-500 italic">No students found for "{courseFilter}". Try "BSIT" or "BSEE".</p>
          ) : (
            <p className="text-gray-500">Enter a course (e.g., BSIT) and click 'Filter' to see results.</p>
          )}
        </section>

      </div>
    </div>
  );
}

export default App;

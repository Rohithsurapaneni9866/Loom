import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import TeacherDashboard from './pages/dashboards/TeacherDashboard';
import StudentDashboard from './pages/dashboards/StudentDashboard';
import ParentDashboard from './pages/dashboards/ParentDashboard';
import About from './pages/About';
import ProtectedRoute from './components/ProtectedRoute';

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold tracking-wider flex items-center gap-2">
              <span>📚</span>
              LOOM
            </div>
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#features" className="hover:text-blue-200 transition">Features</a>
            <Link to="/about" className="hover:text-blue-200 transition">About</Link>
            <a href="#contact" className="hover:text-blue-200 transition">Contact</a>
          </nav>
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-sm font-medium hover:text-blue-200 transition">Login</Link>
            <Link to="/register" className="bg-white text-blue-600 px-5 py-2 rounded-full text-sm font-bold shadow-sm hover:shadow-md hover:bg-gray-50 transition">Register</Link>
          </div>
        </div>
      </header>

      <main>
        <div className="bg-blue-50 py-24 border-b border-blue-100">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Smart School Communication Portal</h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">Connecting teachers, parents, and students on a unified platform. Streamlining interactions, academic progress, and making education more transparent.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-full shadow-lg transition transform hover:-translate-y-1">Get Started Now</Link>
              <a href="#features" className="bg-white hover:bg-gray-50 text-blue-600 font-bold px-8 py-3 rounded-full shadow-lg transition transform hover:-translate-y-1">Learn More</a>
            </div>
          </div>
        </div>

        <div id="features" className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Features Tailored for Everyone</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Loom provides customized dashboards and essential tools designed specifically for Administrators, Teachers, Parents, and Students.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 transition hover:shadow-lg">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6">👨‍🏫</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">For Teachers</h3>
                <p className="text-gray-600">Upload assignments, record marks, track attendance, and securely communicate with parents all in one place.</p>
              </div>
              <div className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 transition hover:shadow-lg">
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-2xl mb-6">👪</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">For Parents</h3>
                <p className="text-gray-600">Stay updated with your child's academic performance, daily attendance, assignments, and school announcements.</p>
              </div>
              <div className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 transition hover:shadow-lg">
                <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl mb-6">🎓</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">For Students</h3>
                <p className="text-gray-600">Easily check assignments, download study materials, track grades, and view your attendance records seamlessly.</p>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div id="about" className="py-24 bg-blue-600 text-white">
          <div className="container mx-auto px-6 max-w-5xl text-center">
            <span className="bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6 inline-block">About Loom</span>
            <h2 className="text-4xl font-extrabold mb-6 leading-tight">The Smart Communication<br />Hub for Modern Schools</h2>
            <p className="text-blue-100 text-lg leading-relaxed max-w-3xl mx-auto mb-5">
              Loom is a next-generation school management platform built to connect every stakeholder — administrators, teachers, parents, and students — in one unified, secure, and transparent digital ecosystem.
            </p>
            <p className="text-blue-100 text-lg leading-relaxed max-w-3xl mx-auto mb-10">
              From real-time attendance tracking and grade management to fee records and class timetables, Loom replaces fragmented paper-based processes with a powerful, role-specific digital experience that every school deserves.
            </p>
            <Link
              to="/about"
              className="bg-white text-blue-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-blue-50 transition transform hover:-translate-y-1 inline-block"
            >
              Learn More About Us →
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="text-2xl font-bold text-white tracking-wider flex items-center justify-center gap-2 mb-6">
            <span>📚</span> LOOM
          </div>
          <p className="mb-6">Weave the Future of Education.</p>
          <div className="border-t border-gray-800 pt-6">
            <p>&copy; {new Date().getFullYear()} Loom Portal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        {/* Dashboards */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/teacher" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherDashboard /></ProtectedRoute>} />
        <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
        <Route path="/parent" element={<ProtectedRoute allowedRoles={['parent']}><ParentDashboard /></ProtectedRoute>} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;

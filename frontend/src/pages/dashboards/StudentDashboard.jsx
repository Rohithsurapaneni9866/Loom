import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    User,
    Book,
    Calendar,
    Target,
    Award,
    Clock,
    LogOut,
    Menu,
    X,
    Trophy
} from 'lucide-react';

export default function StudentDashboard() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTabRaw] = useState(() => localStorage.getItem('studentActiveTab') || 'dashboard');
    const setActiveTab = (tab) => { setActiveTabRaw(tab); localStorage.setItem('studentActiveTab', tab); };
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'profile', label: 'My Profile', icon: User },
        { id: 'academics', label: 'Academic Records', icon: Book },
        { id: 'timetable', label: 'My Timetable', icon: Clock },
        { id: 'sports', label: 'Sports & Activities', icon: Trophy },
        { id: 'assignments', label: 'Assignments', icon: Target },
        { id: 'achievements', label: 'Achievements', icon: Award },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="space-y-6">
                        {/* Welcome Banner */}
                        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white shadow-lg">
                            <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
                            <p className="opacity-90">You have 2 upcoming exams and 3 pending assignments this week.</p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Overall Attendance</h3>
                                <p className="text-3xl font-bold text-gray-800 mt-2">94%</p>
                                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-4">
                                    <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '94%' }}></div>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Last Term Grade</h3>
                                <p className="text-3xl font-bold text-blue-600 mt-2">A+</p>
                                <p className="text-xs text-gray-400 mt-1">GPA: 3.8/4.0</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Sports Points</h3>
                                <p className="text-3xl font-bold text-orange-500 mt-2">120</p>
                                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                    ↑ Top 10%
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Detailed Timetable / Next Classes */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-bold text-gray-800">Upcoming Classes</h3>
                                    <button className="text-sm text-green-600 font-medium hover:underline">View Full</button>
                                </div>
                                <div className="divide-y divide-gray-100">
                                    {[
                                        { time: '09:00 AM', subject: 'Mathematics', teacher: 'Mr. Sharma', room: '204' },
                                        { time: '10:00 AM', subject: 'Physics', teacher: 'Mrs. Verma', room: 'Lab 2' },
                                        { time: '11:15 AM', subject: 'English', teacher: 'Ms. Davis', room: '101' },
                                    ].map((cls, idx) => (
                                        <div key={idx} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
                                            <div className="flex items-center gap-4">
                                                <div className="text-sm font-bold text-gray-500 w-16">{cls.time}</div>
                                                <div>
                                                    <h4 className="font-bold text-gray-800">{cls.subject}</h4>
                                                    <p className="text-xs text-gray-500">{cls.teacher}</p>
                                                </div>
                                            </div>
                                            <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded">
                                                {cls.room}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recent Achievements / Extracurriculars */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                                <div className="p-6 border-b border-gray-100">
                                    <h3 className="font-bold text-gray-800">Recent Activities</h3>
                                </div>
                                <div className="p-6 space-y-6">
                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
                                                <Trophy className="w-4 h-4" />
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-sm">Create Inter-School Match</h4>
                                            <p className="text-xs text-gray-500 mt-1">Won Man of the Match</p>
                                            <p className="text-xs text-gray-400 mt-2">2 days ago</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                                                <Award className="w-4 h-4" />
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-sm">Debate Club Certification</h4>
                                            <p className="text-xs text-gray-500 mt-1">Participation Certificate</p>
                                            <p className="text-xs text-gray-400 mt-2">1 week ago</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="flex flex-col items-center justify-center h-96 text-gray-500">
                        <Book className="w-16 h-16 mb-4 text-gray-300" />
                        <h3 className="text-lg font-medium">Accessing Records...</h3>
                        <p>Loading {activeTab} data from Student Profile.</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans flex">
            {/* Sidebar */}
            <aside className={`bg-white w-64 border-r border-gray-200 fixed h-full z-30 transition-transform transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-bold text-xl text-green-600 tracking-wider">
                        <span>📚</span> LOOM
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-500">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-80px)]">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActiveTab(item.id);
                                setSidebarOpen(false);
                            }}
                            className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === item.id
                                ? 'bg-green-50 text-green-600'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </button>
                    ))}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg mt-8"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 transition-all">
                {/* Header */}
                <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-20">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(true)} className="md:hidden text-gray-600">
                            <Menu className="w-6 h-6" />
                        </button>
                        <h2 className="text-xl font-bold text-gray-800 capitalize">
                            {menuItems.find(i => i.id === activeTab)?.label}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-gray-900">{user.name || 'Student'}</p>
                            <p className="text-xs text-gray-500 uppercase">Class 10-A</p>
                        </div>
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold border border-green-200">
                            {user.name ? user.name.charAt(0).toUpperCase() : 'S'}
                        </div>
                    </div>
                </header>

                {/* Dashboard Viewer */}
                <div className="p-6">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
}

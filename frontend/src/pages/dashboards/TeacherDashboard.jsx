import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    User,
    BookOpen,
    CalendarCheck,
    FileText,
    Megaphone,
    MessageSquare,
    Video,
    Calendar,
    Clock,
    LogOut,
    Menu,
    X
} from 'lucide-react';

export default function TeacherDashboard() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTabRaw] = useState(() => localStorage.getItem('teacherActiveTab') || 'dashboard');
    const setActiveTab = (tab) => { setActiveTabRaw(tab); localStorage.setItem('teacherActiveTab', tab); };
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'profile', label: 'My Profile', icon: User },
        { id: 'assignments', label: 'Assignments', icon: BookOpen },
        { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
        { id: 'reports', label: 'Academic Reports', icon: FileText },
        { id: 'announcements', label: 'Announcements', icon: Megaphone },
        { id: 'communication', label: 'Communication', icon: MessageSquare },
        { id: 'materials', label: 'Study Materials', icon: Video },
        { id: 'timetable', label: 'My Timetable', icon: Clock },
        { id: 'leave', label: 'Leave Management', icon: Calendar },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {/* Stats Cards */}
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Total Classes</h3>
                                <p className="text-3xl font-bold text-blue-600 mt-2">5</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Students</h3>
                                <p className="text-3xl font-bold text-green-600 mt-2">142</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Pending Assignments</h3>
                                <p className="text-3xl font-bold text-orange-600 mt-2">8</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Next Class</h3>
                                <p className="text-xl font-bold text-purple-600 mt-2">Math (10-A)</p>
                                <p className="text-xs text-gray-400">Starts in 15 mins</p>
                            </div>
                        </div>

                        {/* Recent Activity / Schedule */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="font-bold text-gray-800 mb-4">Today's Schedule</h3>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition">
                                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-4">
                                                {9 + i}:00
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-800">Mathematics - Class 10-{String.fromCharCode(64 + i)}</h4>
                                                <p className="text-sm text-gray-500">Chapter 4: Quadratic Equations</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="font-bold text-gray-800 mb-4">Pending Tasks</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
                                        <span className="text-gray-700">Upload marks for Class 9-B</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
                                        <span className="text-gray-700">Approve leave request from Sarah</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
                                        <span className="text-gray-700">Prepare visual aids for Monday</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="flex flex-col items-center justify-center h-96 text-gray-500">
                        <FileText className="w-16 h-16 mb-4 text-gray-300" />
                        <h3 className="text-lg font-medium">Module Under Construction</h3>
                        <p>This {activeTab} module will be enabled shortly.</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans flex">
            {/* Sidebar */}
            <aside className={`bg-white w-64 border-r border-gray-200 fixed h-full z-30 transition-transform transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-bold text-xl text-blue-600 tracking-wider">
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
                                ? 'bg-blue-50 text-blue-600'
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
                            <p className="text-sm font-bold text-gray-900">{user.name || 'Teacher'}</p>
                            <p className="text-xs text-gray-500 uppercase">{user.role}</p>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border border-blue-200">
                            {user.name ? user.name.charAt(0).toUpperCase() : 'T'}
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

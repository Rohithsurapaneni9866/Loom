import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    Banknote,
    Settings,
    LogOut,
    Menu,
    X,
    UserPlus,
    Calendar,
    Bell,
    Heart
} from 'lucide-react';
import AddStudentModal from './components/AddStudentModal';
import AddTeacherModal from './components/AddTeacherModal';
import AddParentModal from './components/AddParentModal';
import AddTimetableModal from './components/AddTimetableModal';
import StudentsList from './components/StudentsList';
import TeachersList from './components/TeachersList';
import TimetableView from './components/TimetableView';
import ParentsList from './components/ParentsList';
import FeesFinance from './components/FeesFinance';
import api from '../../api';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTabRaw] = useState(() => localStorage.getItem('adminActiveTab') || 'dashboard');
    const setActiveTab = (tab) => { setActiveTabRaw(tab); localStorage.setItem('adminActiveTab', tab); };
    const [showStudentModal, setShowStudentModal] = useState(false);
    const [showTeacherModal, setShowTeacherModal] = useState(false);
    const [showParentModal, setShowParentModal] = useState(false);
    const [showTimetableModal, setShowTimetableModal] = useState(false);
    const [recentStudents, setRecentStudents] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState([]);
    const [stats, setStats] = useState({ totalStudents: 0, totalTeachers: 0, feeCollection: 'Loading...', systemAlerts: 0 });
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const fetchDashboardData = async () => {
        try {
            const [recentRes, statsRes] = await Promise.all([
                api.get('/api/admin/students/recent'),
                api.get('/api/admin/dashboard-stats')
            ]);
            setRecentStudents(recentRes.data);
            setStats(statsRes.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        }
    };

    useEffect(() => {
        if (!showStudentModal && !showTeacherModal) {
            fetchDashboardData();
        }
    }, [showStudentModal, showTeacherModal]);

    const handleSelectStudent = (id) => {
        setSelectedStudents(prev =>
            prev.includes(id) ? prev.filter(sId => sId !== id) : [...prev, id]
        );
    };

    const handleDeleteSelected = async () => {
        if (selectedStudents.length === 0) return;
        if (!window.confirm(`Are you sure you want to permanently delete these ${selectedStudents.length} students?`)) return;

        try {
            await api.post('/api/admin/students/delete', { studentIds: selectedStudents });
            setSelectedStudents([]); // Reset selection
            fetchDashboardData(); // Refresh table and stats
        } catch (error) {
            console.error('Error deleting students:', error);
            alert('Failed to delete selected students.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'students', label: 'Manage Students', icon: GraduationCap },
        { id: 'teachers', label: 'Manage Teachers', icon: Users },
        { id: 'parents', label: 'Manage Parents', icon: Heart },
        { id: 'classes', label: 'Classes & Timetables', icon: Calendar },
        { id: 'fees', label: 'Fees & Finance', icon: Banknote },
        { id: 'announcements', label: 'System Announcements', icon: Bell },
        { id: 'settings', label: 'Global Settings', icon: Settings },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="space-y-6">
                        {/* KPI Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Total Students</h3>
                                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalStudents}</p>
                                <p className="text-xs text-green-600 mt-1">Enrolled Accounts</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Total Teachers</h3>
                                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalTeachers}</p>
                                <p className="text-xs text-gray-400 mt-1">Employed Staff</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">Fee Collection</h3>
                                <p className="text-3xl font-bold text-green-600 mt-2">{stats.feeCollection}</p>
                                <p className="text-xs text-gray-400 mt-1">Monthly Estimates</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-gray-500 text-sm font-medium">System Alerts</h3>
                                <p className="text-3xl font-bold text-orange-500 mt-2">{stats.systemAlerts}</p>
                                <p className="text-xs text-gray-400 mt-1">Pending Processing</p>
                            </div>
                        </div>

                        {/* Recent Registrations / Quick Actions */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-bold text-gray-800">Recent Admissions</h3>
                                    <div className="flex gap-4 items-center">
                                        {selectedStudents.length > 0 && (
                                            <button onClick={handleDeleteSelected} className="text-sm bg-red-50 text-red-600 px-3 py-1 rounded-lg font-bold border border-red-200 hover:bg-red-100 hover:shadow transition">
                                                Delete Selected ({selectedStudents.length})
                                            </button>
                                        )}
                                        <button onClick={() => setActiveTab('students')} className="text-sm text-blue-600 font-medium hover:underline">View All</button>
                                    </div>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left text-gray-500">
                                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                            <tr>
                                                <th className="px-4 py-3 w-10"></th>
                                                <th className="px-4 py-3">Student Name</th>
                                                <th className="px-4 py-3">Class</th>
                                                <th className="px-4 py-3">Status</th>
                                                <th className="px-4 py-3">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {recentStudents.length > 0 ? recentStudents.map((student) => (
                                                <tr key={student.id} className={`border-b transition ${selectedStudents.includes(student.id) ? 'bg-red-50' : 'hover:bg-gray-50'}`}>
                                                    <td className="px-4 py-3">
                                                        <input
                                                            type="checkbox"
                                                            className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                                                            checked={selectedStudents.includes(student.id)}
                                                            onChange={() => handleSelectStudent(student.id)}
                                                        />
                                                    </td>
                                                    <td className="px-4 py-3 font-medium text-gray-900">{student.name}</td>
                                                    <td className="px-4 py-3">Class {student.currentClass}{student.section ? `-${student.section}` : ''}</td>
                                                    <td className="px-4 py-3">
                                                        <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-xs">{student.status}</span>
                                                    </td>
                                                    <td className="px-4 py-3">{new Date(student.createdAt).toLocaleDateString()}</td>
                                                </tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan="5" className="px-4 py-8 text-center text-gray-400">No students registered yet.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                <h3 className="font-bold text-gray-800 mb-6">Quick Actions</h3>
                                <div className="space-y-4">
                                    <button onClick={() => setShowStudentModal(true)} className="w-full flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition">
                                        <div className="bg-blue-200 p-2 rounded-full"><UserPlus className="w-4 h-4" /></div>
                                        <span className="font-medium">Add New Student</span>
                                    </button>
                                    <button onClick={() => setShowTeacherModal(true)} className="w-full flex items-center gap-3 p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition">
                                        <div className="bg-purple-200 p-2 rounded-full"><UserPlus className="w-4 h-4" /></div>
                                        <span className="font-medium">Add New Teacher</span>
                                    </button>
                                    <button onClick={() => setShowParentModal(true)} className="w-full flex items-center gap-3 p-3 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition">
                                        <div className="bg-rose-200 p-2 rounded-full"><Heart className="w-4 h-4" /></div>
                                        <span className="font-medium">Add New Parent</span>
                                    </button>
                                    <button onClick={() => setShowTimetableModal(true)} className="w-full flex items-center gap-3 p-3 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition">
                                        <div className="bg-indigo-200 p-2 rounded-full"><Calendar className="w-4 h-4" /></div>
                                        <span className="font-medium">Create Timetable</span>
                                    </button>
                                    <button className="w-full flex items-center gap-3 p-3 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition">
                                        <div className="bg-orange-200 p-2 rounded-full"><Bell className="w-4 h-4" /></div>
                                        <span className="font-medium">Make Announcement</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'students':
                return <StudentsList />;
            case 'teachers':
                return <TeachersList />;
            case 'parents':
                return <ParentsList />;
            case 'classes':
                return <TimetableView />;
            case 'fees':
                return <FeesFinance />;
            default:
                return (
                    <div className="flex flex-col items-center justify-center h-96 text-gray-500">
                        <Settings className="w-16 h-16 mb-4 text-gray-300" />
                        <h3 className="text-lg font-medium">Administration Module</h3>
                        <p>The {activeTab} panel is currently under development.</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans flex">
            {/* Sidebar */}
            <aside className={`bg-gray-900 text-white w-64 fixed h-full z-30 transition-transform transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-bold text-xl tracking-wider">
                        <span>🛡️</span> ADMIN
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-400 hover:text-white">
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
                                ? 'bg-blue-600 text-white shadow-lg'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </button>
                    ))}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-400 hover:bg-gray-800 rounded-lg mt-8"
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
                            Admin Overview - {menuItems.find(i => i.id === activeTab)?.label}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-gray-900">{user.name || 'Administrator'}</p>
                            <p className="text-xs text-gray-500 uppercase">Super Admin</p>
                        </div>
                        <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold border border-gray-600">
                            A
                        </div>
                    </div>
                </header>

                {/* Dashboard Viewer */}
                <div className="p-6">
                    {renderContent()}
                </div>
            </main>

            {/* Modals */}
            {showStudentModal && <AddStudentModal onClose={() => setShowStudentModal(false)} />}
            {showTeacherModal && <AddTeacherModal onClose={() => setShowTeacherModal(false)} />}
            {showParentModal && <AddParentModal onClose={() => setShowParentModal(false)} />}
            {showTimetableModal && <AddTimetableModal onClose={() => setShowTimetableModal(false)} />}
        </div>
    );
}

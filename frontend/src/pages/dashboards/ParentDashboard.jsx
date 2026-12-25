import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    FileText,
    CalendarCheck,
    Banknote,
    MessageSquare,
    LogOut,
    Menu,
    X,
    Bell,
    GraduationCap,
    BookOpen,
    TrendingUp,
    Clock
} from 'lucide-react';
import api from '../../api';

export default function ParentDashboard() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTabRaw] = useState(() => localStorage.getItem('parentActiveTab') || 'dashboard');
    const setActiveTab = (tab) => { setActiveTabRaw(tab); localStorage.setItem('parentActiveTab', tab); };
    const [children, setChildren] = useState([]);
    const [timetable, setTimetable] = useState([]);
    const [loadingChildren, setLoadingChildren] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    useEffect(() => {
        // Fetch this parent's linked children and timetable
        Promise.all([
            api.get('/api/parent/my-children').catch(() => ({ data: [] })),
            api.get('/api/admin/timetable').catch(() => ({ data: [] }))
        ]).then(([childRes, ttRes]) => {
            setChildren(childRes.data);
            setTimetable(ttRes.data);
        }).finally(() => setLoadingChildren(false));
    }, []);

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'children', label: 'My Children', icon: Users },
        { id: 'timetable', label: 'Class Timetable', icon: CalendarCheck },
        { id: 'reports', label: 'Academic Reports', icon: FileText },
        { id: 'fees', label: 'Fee Payments', icon: Banknote },
        { id: 'communication', label: 'Messages', icon: MessageSquare },
        { id: 'announcements', label: 'Announcements', icon: Bell },
    ];

    const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const SUBJECT_COLORS = {
        'Mathematics': 'bg-blue-100 text-blue-800', 'Physics': 'bg-indigo-100 text-indigo-800',
        'Chemistry': 'bg-green-100 text-green-800', 'Biology': 'bg-emerald-100 text-emerald-800',
        'English': 'bg-yellow-100 text-yellow-800', 'Hindi': 'bg-orange-100 text-orange-800',
        'Social Science': 'bg-red-100 text-red-800', 'Computer Science': 'bg-purple-100 text-purple-800',
        'EVS': 'bg-lime-100 text-lime-800', 'Science': 'bg-teal-100 text-teal-800',
    };
    const getColor = (subject) => SUBJECT_COLORS[subject] || 'bg-gray-100 text-gray-700';

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="space-y-6">
                        {/* Welcome Banner */}
                        <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)' }} />
                            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <p className="text-purple-200 text-sm font-semibold uppercase tracking-widest mb-1">Parent Portal</p>
                                    <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name?.split(' ')[0]}!</h2>
                                    <p className="opacity-80 text-sm">Stay connected with your child's school journey in real time.</p>
                                </div>
                                {!loadingChildren && children.length > 0 && (
                                    <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-5 py-4 shrink-0">
                                        <p className="text-xs text-white/70 uppercase font-bold tracking-wider mb-2">Your Child{children.length > 1 ? 'ren' : ''}</p>
                                        {children.map(child => (
                                            <div key={child.id} className="flex items-center gap-2 mb-1 last:mb-0">
                                                <div className="w-6 h-6 rounded-full bg-white/30 flex items-center justify-center text-white font-bold text-xs shrink-0">
                                                    {child.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white text-sm">{child.name}</p>
                                                    {child.currentClass && <p className="text-white/70 text-xs">Class {child.currentClass}{child.section ? `-${child.section}` : ''}</p>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-gray-500 text-sm font-medium">Children Linked</h3>
                                    <div className="w-9 h-9 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <Users className="w-5 h-5 text-purple-600" />
                                    </div>
                                </div>
                                <p className="text-3xl font-bold text-gray-800">{children.length}</p>
                                <p className="text-xs text-gray-400 mt-1">Enrolled accounts</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-gray-500 text-sm font-medium">Timetable Entries</h3>
                                    <div className="w-9 h-9 bg-indigo-100 rounded-lg flex items-center justify-center">
                                        <CalendarCheck className="w-5 h-5 text-indigo-600" />
                                    </div>
                                </div>
                                <p className="text-3xl font-bold text-gray-800">{timetable.length}</p>
                                <p className="text-xs text-gray-400 mt-1">Schedule slots available</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-gray-500 text-sm font-medium">Upcoming Fees</h3>
                                    <div className="w-9 h-9 bg-red-100 rounded-lg flex items-center justify-center">
                                        <Banknote className="w-5 h-5 text-red-500" />
                                    </div>
                                </div>
                                <p className="text-3xl font-bold text-red-500">₹4,500</p>
                                <p className="text-xs text-gray-400 mt-1">Due: March 15, 2026</p>
                            </div>
                        </div>

                        {/* Children Cards + Announcements */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Children */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><GraduationCap className="w-5 h-5 text-purple-500" /> Enrolled Children</h3>
                                {loadingChildren ? (
                                    <p className="text-sm text-gray-400">Loading...</p>
                                ) : children.length > 0 ? children.map(child => (
                                    <div key={child.id} className="flex items-center gap-4 p-3 bg-purple-50 rounded-xl mb-3">
                                        <div className="w-12 h-12 rounded-full bg-purple-200 text-purple-700 flex items-center justify-center font-bold text-lg shrink-0">
                                            {child.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{child.name}</p>
                                            <p className="text-xs text-gray-500">Class {child.currentClass} - Section {child.section}</p>
                                            <p className="text-xs text-gray-400">{child.email}</p>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center py-8 text-gray-400">
                                        <Users className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                                        <p className="text-sm">No children linked to this account.</p>
                                        <p className="text-xs mt-1">Contact admin to link your child's account.</p>
                                    </div>
                                )}
                            </div>

                            {/* Announcements */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                                <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-bold text-gray-800 flex items-center gap-2"><Bell className="w-4 h-4 text-orange-500" /> School Notices</h3>
                                </div>
                                <div className="divide-y divide-gray-100">
                                    {[
                                        { title: 'Parent-Teacher Meeting', desc: 'Scheduled for this Saturday regarding Term 1 results.', tag: 'Meeting', color: 'bg-blue-100 text-blue-700' },
                                        { title: 'Holiday Notice', desc: 'School will remain closed on Monday due to a public holiday.', tag: 'Holiday', color: 'bg-orange-100 text-orange-700' },
                                        { title: 'Annual Day Practice', desc: 'All students from Class 5–10 must attend Saturday rehearsal.', tag: 'Event', color: 'bg-green-100 text-green-700' },
                                    ].map((n, i) => (
                                        <div key={i} className="p-4 hover:bg-gray-50 transition">
                                            <div className="flex items-start gap-3">
                                                <span className={`text-xs px-2 py-0.5 rounded-full font-bold shrink-0 mt-0.5 ${n.color}`}>{n.tag}</span>
                                                <div>
                                                    <p className="font-bold text-gray-800 text-sm">{n.title}</p>
                                                    <p className="text-xs text-gray-500 mt-1">{n.desc}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'children':
                return (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2"><GraduationCap className="w-5 h-5 text-purple-500" /> My Children's Profiles</h2>
                        {loadingChildren ? <p className="text-gray-400">Loading...</p> :
                            children.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {children.map(child => (
                                        <div key={child.id} className="border border-purple-100 rounded-2xl p-6 bg-gradient-to-br from-purple-50 to-indigo-50">
                                            <div className="flex items-center gap-4 mb-5">
                                                <div className="w-16 h-16 rounded-full bg-purple-200 text-purple-700 flex items-center justify-center font-bold text-2xl">
                                                    {child.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-xl font-bold text-gray-900">{child.name}</p>
                                                    <p className="text-sm text-purple-600 font-medium">{child.email}</p>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3 text-sm">
                                                <div className="bg-white rounded-lg p-3 border border-purple-100">
                                                    <p className="text-xs text-gray-400 uppercase font-semibold">Class</p>
                                                    <p className="font-bold text-gray-800 mt-1">Class {child.currentClass}</p>
                                                </div>
                                                <div className="bg-white rounded-lg p-3 border border-purple-100">
                                                    <p className="text-xs text-gray-400 uppercase font-semibold">Section</p>
                                                    <p className="font-bold text-gray-800 mt-1">{child.section || 'N/A'}</p>
                                                </div>
                                                <div className="bg-white rounded-lg p-3 border border-purple-100">
                                                    <p className="text-xs text-gray-400 uppercase font-semibold">Phone</p>
                                                    <p className="font-bold text-gray-800 mt-1">{child.phone}</p>
                                                </div>
                                                <div className="bg-white rounded-lg p-3 border border-purple-100">
                                                    <p className="text-xs text-gray-400 uppercase font-semibold">Status</p>
                                                    <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full mt-1">Admitted</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                                    <GraduationCap className="w-16 h-16 text-gray-200 mb-4" />
                                    <p className="font-medium">No children linked to your account yet.</p>
                                    <p className="text-sm mt-1">Please contact your school administrator.</p>
                                </div>
                            )
                        }
                    </div>
                );

            case 'timetable':
                const grouped = DAY_ORDER.reduce((acc, day) => {
                    acc[day] = timetable.filter(e => e.day === day).sort((a, b) => a.timeStart.localeCompare(b.timeStart));
                    return acc;
                }, {});
                return (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2"><CalendarCheck className="w-5 h-5 text-indigo-500" /> Class Timetable</h2>
                        {timetable.length === 0 ? (
                            <div className="text-center py-16 text-gray-400">
                                <CalendarCheck className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                                <p>No timetable data available yet.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {DAY_ORDER.map(day => grouped[day].length > 0 && (
                                    <div key={day} className="border border-gray-100 rounded-xl overflow-hidden">
                                        <div className="bg-indigo-600 text-white px-4 py-2.5 font-bold text-sm">{day}</div>
                                        <div className="divide-y divide-gray-50">
                                            {grouped[day].map(entry => (
                                                <div key={entry._id} className="px-4 py-3 flex items-start gap-3">
                                                    <div className="text-xs text-gray-400 font-mono shrink-0 pt-0.5">{entry.timeStart}<br />{entry.timeEnd}</div>
                                                    <div>
                                                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getColor(entry.subject)}`}>{entry.subject}</span>
                                                        <p className="text-xs text-gray-500 mt-1">Class {entry.className} - {entry.section}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );

            default:
                return (
                    <div className="flex flex-col items-center justify-center h-80 text-gray-400 bg-white rounded-xl border border-gray-100">
                        <BookOpen className="w-16 h-16 mb-4 text-gray-200" />
                        <h3 className="text-lg font-medium text-gray-600">Coming Soon</h3>
                        <p className="text-sm mt-1">The <span className="font-semibold text-purple-500">{activeTab}</span> section is under development.</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans flex">
            {/* Sidebar */}
            <aside className={`bg-white w-64 border-r border-gray-200 fixed h-full z-30 transition-transform transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 flex flex-col`}>
                <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-bold text-xl text-purple-600 tracking-wider">
                        <span>📚</span> LOOM
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-500"><X className="w-6 h-6" /></button>
                </div>

                {/* Parent Info */}
                <div className="p-4 border-b border-gray-100 bg-purple-50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center text-purple-700 font-bold text-lg">
                            {user.name?.charAt(0).toUpperCase() || 'P'}
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 text-sm truncate max-w-[140px]">{user.name || 'Parent'}</p>
                            <p className="text-xs text-purple-500 uppercase font-semibold">Parent Account</p>
                        </div>
                    </div>
                </div>

                <nav className="p-4 space-y-1 overflow-y-auto flex-1">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                            className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === item.id
                                ? 'bg-purple-600 text-white shadow-md'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </button>
                    ))}
                    <button onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg mt-4">
                        <LogOut className="w-5 h-5" /> Logout
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 transition-all flex flex-col">
                {/* Header */}
                <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-20">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(true)} className="md:hidden text-gray-600"><Menu className="w-6 h-6" /></button>
                        <h2 className="text-lg font-bold text-gray-800">{menuItems.find(i => i.id === activeTab)?.label}</h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="w-9 h-9 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold border border-purple-200">
                            {user.name?.charAt(0).toUpperCase() || 'P'}
                        </div>
                    </div>
                </header>

                <div className="p-6 flex-1">{renderContent()}</div>
            </main>
        </div>
    );
}

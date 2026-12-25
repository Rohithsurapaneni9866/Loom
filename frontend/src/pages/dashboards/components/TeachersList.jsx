import { useState, useEffect } from 'react';
import { Search, Mail, Phone, BookOpen, Briefcase } from 'lucide-react';
import api from '../../../api';

export default function TeachersList() {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const fetchTeachers = async () => {
        setLoading(true);
        try {
            const res = await api.get('/api/admin/teachers');
            setTeachers(res.data);
        } catch (error) {
            console.error('Error fetching teachers:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, []);

    const filtered = teachers.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.email.toLowerCase().includes(search.toLowerCase()) ||
        t.subjectSpecialization.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <div className="p-8 text-center text-gray-500">Loading teacher directory...</div>;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">Teacher Directory</h2>
                    <p className="text-sm text-gray-500 mt-1">View and manage all teaching staff profiles</p>
                </div>
                <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search teachers..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 w-full sm:w-64"
                    />
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-500">
                    <thead className="bg-gray-50 text-xs text-gray-700 uppercase border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4">Teacher Details</th>
                            <th className="px-6 py-4">Employee ID</th>
                            <th className="px-6 py-4">Specialization</th>
                            <th className="px-6 py-4">Contact Information</th>
                            <th className="px-6 py-4">Designation</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length > 0 ? filtered.map(teacher => (
                            <tr key={teacher.id} className="border-b border-gray-50 hover:bg-purple-50/40 transition">
                                <td className="px-6 py-4">
                                    <div className="flex flex-row items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold shrink-0">
                                            {teacher.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{teacher.name}</p>
                                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                                                <Briefcase className="w-3 h-3" /> Joined: {new Date(teacher.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-mono text-gray-700">{teacher.employeeId}</td>
                                <td className="px-6 py-4">
                                    <span className="flex items-center gap-1.5 text-gray-700 font-medium">
                                        <BookOpen className="w-4 h-4 text-purple-500" /> {teacher.subjectSpecialization}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <p className="flex items-center gap-2 text-gray-600"><Mail className="w-4 h-4 text-gray-400" /> {teacher.email}</p>
                                        <p className="flex items-center gap-2 text-gray-600"><Phone className="w-4 h-4 text-gray-400" /> {teacher.phone}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium border border-purple-200">
                                        {teacher.designation}
                                    </span>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-gray-400">
                                    <div className="flex flex-col items-center justify-center">
                                        <Search className="w-12 h-12 text-gray-200 mb-3" />
                                        <p>No teachers found matching your criteria.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

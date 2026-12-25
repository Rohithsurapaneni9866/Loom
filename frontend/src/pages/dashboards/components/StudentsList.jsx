import { useState, useEffect } from 'react';
import { Search, Trash2, Mail, Phone, GraduationCap } from 'lucide-react';
import api from '../../../api';

export default function StudentsList() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedStudents, setSelectedStudents] = useState([]);

    const fetchStudents = async () => {
        setLoading(true);
        try {
            const res = await api.get('/api/admin/students');
            setStudents(res.data);
        } catch (error) {
            console.error('Error fetching students:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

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
            setSelectedStudents([]);
            fetchStudents(); // Refresh full list
        } catch (error) {
            console.error('Error deleting students:', error);
            alert('Failed to delete selected students.');
        }
    };

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase()) ||
        student.currentClass.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading student database...</div>;
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">Student Directory</h2>
                    <p className="text-sm text-gray-500 mt-1">Manage and view all enrolled student details</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search students..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
                        />
                    </div>
                </div>
            </div>

            {selectedStudents.length > 0 && (
                <div className="bg-blue-50 px-6 py-3 border-b border-blue-100 flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-800">{selectedStudents.length} students selected</span>
                    <button onClick={handleDeleteSelected} className="flex items-center gap-2 text-sm bg-red-100 text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-200 transition font-medium border border-red-200">
                        <Trash2 className="w-4 h-4" /> Delete Selected
                    </button>
                </div>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-500">
                    <thead className="bg-gray-50 text-xs text-gray-700 uppercase border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 w-10">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                    checked={selectedStudents.length > 0 && selectedStudents.length === filteredStudents.length}
                                    onChange={(e) => {
                                        if (e.target.checked) setSelectedStudents(filteredStudents.map(s => s.id));
                                        else setSelectedStudents([]);
                                    }}
                                />
                            </th>
                            <th className="px-6 py-4">Student Details</th>
                            <th className="px-6 py-4">Class & Section</th>
                            <th className="px-6 py-4">Contact Information</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length > 0 ? filteredStudents.map(student => (
                            <tr key={student.id} className={`border-b border-gray-50 hover:bg-blue-50/50 transition ${selectedStudents.includes(student.id) ? 'bg-blue-50' : ''}`}>
                                <td className="px-6 py-4">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                                        checked={selectedStudents.includes(student.id)}
                                        onChange={() => handleSelectStudent(student.id)}
                                    />
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-row items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">
                                            {student.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{student.name}</p>
                                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><GraduationCap className="w-3 h-3" /> Enrolled: {new Date(student.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-700">
                                    Class {student.currentClass} {student.section ? ` - ${student.section}` : ''}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <p className="flex items-center gap-2 text-gray-600"><Mail className="w-4 h-4 text-gray-400" /> {student.email}</p>
                                        <p className="flex items-center gap-2 text-gray-600"><Phone className="w-4 h-4 text-gray-400" /> {student.phone}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium border border-green-200">
                                        {student.status}
                                    </span>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-gray-400">
                                    <div className="flex flex-col items-center justify-center">
                                        <Search className="w-12 h-12 text-gray-200 mb-3" />
                                        <p>No students found matching your criteria.</p>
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

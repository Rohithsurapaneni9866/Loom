import { useState, useEffect } from 'react';
import { Search, Calendar } from 'lucide-react';
import api from '../../../api';

const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const SUBJECT_COLORS = {
    'Mathematics': 'bg-blue-100 text-blue-800',
    'Physics': 'bg-indigo-100 text-indigo-800',
    'Chemistry': 'bg-green-100 text-green-800',
    'Biology': 'bg-emerald-100 text-emerald-800',
    'English': 'bg-yellow-100 text-yellow-800',
    'Hindi': 'bg-orange-100 text-orange-800',
    'Social Science': 'bg-red-100 text-red-800',
    'Science': 'bg-teal-100 text-teal-800',
    'Computer Science': 'bg-purple-100 text-purple-800',
    'EVS': 'bg-lime-100 text-lime-800',
    'Economics': 'bg-pink-100 text-pink-800',
    'Accountancy': 'bg-rose-100 text-rose-800',
    'Business Studies': 'bg-fuchsia-100 text-fuchsia-800',
};

const getColor = (subject) => SUBJECT_COLORS[subject] || 'bg-gray-100 text-gray-700';

export default function TimetableView() {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterClass, setFilterClass] = useState('');
    const [filterSection, setFilterSection] = useState('');

    useEffect(() => {
        api.get('/api/admin/timetable')
            .then(r => setEntries(r.data))
            .catch(e => console.error(e))
            .finally(() => setLoading(false));
    }, []);

    const allClasses = [...new Set(entries.map(e => e.className))].sort((a, b) => a - b);
    const allSections = [...new Set(entries.filter(e => !filterClass || e.className === filterClass).map(e => e.section))];

    const filtered = entries.filter(e => {
        if (filterClass && e.className !== filterClass) return false;
        if (filterSection && e.section !== filterSection) return false;
        return true;
    });

    const grouped = DAY_ORDER.reduce((acc, day) => {
        acc[day] = filtered.filter(e => e.day === day).sort((a, b) => a.timeStart.localeCompare(b.timeStart));
        return acc;
    }, {});

    if (loading) return <div className="p-8 text-center text-gray-500">Loading timetable...</div>;

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-indigo-600" /> Class Timetables
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">{entries.length} total schedule entries across all classes</p>
                    </div>
                    <div className="flex gap-3">
                        <select value={filterClass} onChange={e => { setFilterClass(e.target.value); setFilterSection(''); }}
                            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm">
                            <option value="">All Classes</option>
                            {allClasses.map(c => <option key={c} value={c}>Class {c}</option>)}
                        </select>
                        <select value={filterSection} onChange={e => setFilterSection(e.target.value)}
                            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm">
                            <option value="">All Sections</option>
                            {allSections.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>

                {filtered.length === 0 ? (
                    <div className="text-center py-16 text-gray-400">
                        <Calendar className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                        <p className="font-medium">No timetable entries found.</p>
                        <p className="text-sm mt-1">Use "Create Timetable" from Quick Actions or upload a CSV file.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {DAY_ORDER.map(day => grouped[day].length > 0 && (
                            <div key={day} className="border border-gray-100 rounded-xl overflow-hidden">
                                <div className="bg-indigo-600 text-white px-4 py-2.5 font-bold text-sm">{day}</div>
                                <div className="divide-y divide-gray-50">
                                    {grouped[day].map(entry => (
                                        <div key={entry._id} className="px-4 py-3 flex items-start gap-3">
                                            <div className="text-xs text-gray-500 font-mono shrink-0 pt-0.5">
                                                {entry.timeStart}<br />{entry.timeEnd}
                                            </div>
                                            <div>
                                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getColor(entry.subject)}`}>
                                                    {entry.subject}
                                                </span>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    Class {entry.className} - {entry.section}
                                                </p>
                                                {entry.teacherEmail && (
                                                    <p className="text-xs text-indigo-500 mt-0.5 truncate max-w-[160px]">{entry.teacherEmail}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

import { useState } from 'react';
import { X, UploadCloud, FileSpreadsheet, Calendar } from 'lucide-react';
import api from '../../../api';

export default function AddTimetableModal({ onClose }) {
    const [tab, setTab] = useState('single');
    const [loading, setLoading] = useState(false);
    const [statusText, setStatusText] = useState('');
    const [isError, setIsError] = useState(false);

    // Single Form state
    const [formData, setFormData] = useState({
        className: '', section: '', day: 'Monday', subject: '', timeStart: '', timeEnd: '', teacherEmail: ''
    });

    // Bulk Form state
    const [file, setFile] = useState(null);

    const handleSingleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatusText('');
        setIsError(false);
        try {
            const res = await api.post('/api/admin/timetable/single', formData);
            setStatusText(res.data.message);
            setFormData({ className: '', section: '', day: 'Monday', subject: '', timeStart: '', timeEnd: '', teacherEmail: '' });
        } catch (error) {
            setIsError(true);
            setStatusText(error.response?.data?.message || 'Failed to add timetable entry');
        } finally {
            setLoading(false);
        }
    };

    const handleBulkSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setIsError(true);
            setStatusText('Please select an Excel or CSV file first.');
            return;
        }

        setLoading(true);
        setStatusText('Uploading and parsing timetable details...');
        setIsError(false);

        const form = new FormData();
        form.append('file', file);

        try {
            const res = await api.post('/api/admin/timetable/bulk', form, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setStatusText(res.data.message);
            if (res.data.errors && res.data.errors.length > 0) {
                console.error('Row errors:', res.data.errors);
            }
        } catch (error) {
            setIsError(true);
            setStatusText(error.response?.data?.message || 'Failed to bulk upload timetable');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden shadow-2xl animate-fade-in">
                {/* Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-indigo-600" />
                        Create Class Timetable
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200 bg-white">
                    <button
                        onClick={() => setTab('single')}
                        className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition ${tab === 'single' ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        <Calendar className="w-4 h-4" /> Single Entry
                    </button>
                    <button
                        onClick={() => setTab('bulk')}
                        className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition ${tab === 'bulk' ? 'bg-green-50 text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        <FileSpreadsheet className="w-4 h-4" /> Bulk Excel/CSV Upload
                    </button>
                </div>

                <div className="p-6">
                    {/* Status Message */}
                    {statusText && (
                        <div className={`mb-6 p-4 rounded-lg text-sm font-medium ${isError ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                            {statusText}
                        </div>
                    )}

                    {/* Single Form Tab */}
                    {tab === 'single' && (
                        <form onSubmit={handleSingleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Class/Grade</label>
                                    <input required type="text" value={formData.className} onChange={e => setFormData({ ...formData, className: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="e.g. Class 10" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                                    <input required type="text" value={formData.section} onChange={e => setFormData({ ...formData, section: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="e.g. A" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Day of Week</label>
                                    <select value={formData.day} onChange={e => setFormData({ ...formData, day: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white">
                                        <option value="Monday">Monday</option>
                                        <option value="Tuesday">Tuesday</option>
                                        <option value="Wednesday">Wednesday</option>
                                        <option value="Thursday">Thursday</option>
                                        <option value="Friday">Friday</option>
                                        <option value="Saturday">Saturday</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                                    <input required type="text" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="e.g. Mathematics" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Time Range</label>
                                    <div className="flex items-center gap-2">
                                        <input required type="time" value={formData.timeStart} onChange={e => setFormData({ ...formData, timeStart: e.target.value })} className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm" />
                                        <span className="text-gray-500">-</span>
                                        <input required type="time" value={formData.timeEnd} onChange={e => setFormData({ ...formData, timeEnd: e.target.value })} className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Teacher Email</label>
                                    <input type="email" value={formData.teacherEmail} onChange={e => setFormData({ ...formData, teacherEmail: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="Assigned Teacher Email" />
                                </div>
                            </div>
                            <div className="mt-6 flex justify-end">
                                <button disabled={loading} type="submit" className="bg-indigo-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-indigo-700 hover:shadow-lg transition disabled:opacity-50">
                                    {loading ? 'Creating...' : 'Add Schedule Entry'}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Bulk Excel/CSV Upload Tab */}
                    {tab === 'bulk' && (
                        <form onSubmit={handleBulkSubmit}>
                            <div className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center hover:bg-gray-50 transition cursor-pointer relative">
                                <input
                                    type="file"
                                    accept=".xlsx, .xls, .csv"
                                    onChange={(e) => setFile(e.target.files[0])}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    required
                                />
                                <UploadCloud className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                <h4 className="text-gray-800 font-bold mb-1">Drag and drop file here, or click to upload</h4>
                                <p className="text-sm text-gray-500 mb-4">Supported files: .XLSX, .CSV</p>
                                {file && (
                                    <div className="bg-green-50 text-green-700 text-sm font-bold py-2 px-4 rounded-full inline-flex items-center gap-2">
                                        <FileSpreadsheet className="w-4 h-4" />
                                        Ready: {file.name}
                                    </div>
                                )}
                            </div>

                            <div className="bg-indigo-50 text-indigo-800 p-4 rounded-lg text-sm mt-6">
                                <strong>Instructions:</strong> Please ensure your Excel/CSV file has the following column headers exactly: <code className="bg-white px-1 py-0.5 rounded text-indigo-600 font-bold">className</code>, <code className="bg-white px-1 py-0.5 rounded text-indigo-600 font-bold">section</code>, <code className="bg-white px-1 py-0.5 rounded text-indigo-600 font-bold">day</code>, <code className="bg-white px-1 py-0.5 rounded text-indigo-600 font-bold">subject</code>, <code className="bg-white px-1 py-0.5 rounded text-indigo-600 font-bold">timeStart</code>, <code className="bg-white px-1 py-0.5 rounded text-indigo-600 font-bold">timeEnd</code>.
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button disabled={loading} type="submit" className="bg-green-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-green-700 hover:shadow-lg transition disabled:opacity-50 flex items-center gap-2">
                                    <UploadCloud className="w-5 h-5" />
                                    {loading ? 'Uploading Database...' : 'Upload & Process File'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
